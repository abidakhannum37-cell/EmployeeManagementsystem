from flask import Blueprint, jsonify, request
from models import db, Employee, Role, Setting

api = Blueprint('api', __name__)


# ---------------------------------------------------------------------------
# Employees
# ---------------------------------------------------------------------------

@api.route('/employees', methods=['GET'])
def get_employees():
    employees = Employee.query.all()
    return jsonify([e.to_dict() for e in employees])


@api.route('/employees/<int:employee_id>', methods=['GET'])
def get_employee(employee_id):
    employee = db.session.get(Employee, employee_id)
    if not employee:
        return jsonify({'error': 'Employee not found'}), 404
    return jsonify(employee.to_dict())


@api.route('/employees', methods=['POST'])
def add_employee():
    data = request.get_json() or {}
    required = ['name', 'email', 'department', 'role']
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({'error': f"Missing fields: {', '.join(missing)}"}), 400
    if Employee.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email is already in use'}), 400
    employee = Employee(
        name=data['name'].strip(),
        email=data['email'].strip(),
        department=data['department'].strip(),
        role=data['role'].strip(),
    )
    db.session.add(employee)
    db.session.commit()
    return jsonify(employee.to_dict()), 201


@api.route('/employees/<int:employee_id>', methods=['PUT'])
def update_employee(employee_id):
    employee = db.session.get(Employee, employee_id)
    if not employee:
        return jsonify({'error': 'Employee not found'}), 404
    data = request.get_json() or {}
    for field in ['name', 'email', 'department', 'role']:
        value = data.get(field)
        if value:
            setattr(employee, field, value.strip())
    db.session.commit()
    return jsonify(employee.to_dict())


@api.route('/employees/<int:employee_id>', methods=['DELETE'])
def delete_employee(employee_id):
    employee = db.session.get(Employee, employee_id)
    if not employee:
        return jsonify({'error': 'Employee not found'}), 404
    db.session.delete(employee)
    db.session.commit()
    return jsonify({'message': 'Employee deleted'})


# ---------------------------------------------------------------------------
# Roles
# ---------------------------------------------------------------------------

@api.route('/roles', methods=['GET'])
def get_roles():
    roles = Role.query.order_by(Role.name).all()
    return jsonify([r.to_dict() for r in roles])


@api.route('/roles', methods=['POST'])
def add_role():
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    if not name:
        return jsonify({'error': 'Role name is required'}), 400
    if Role.query.filter_by(name=name).first():
        return jsonify({'error': 'Role already exists'}), 400
    role = Role(name=name)
    db.session.add(role)
    db.session.commit()
    return jsonify(role.to_dict()), 201


@api.route('/roles/<int:role_id>', methods=['DELETE'])
def delete_role(role_id):
    role = db.session.get(Role, role_id)
    if not role:
        return jsonify({'error': 'Role not found'}), 404
    db.session.delete(role)
    db.session.commit()
    return jsonify({'message': 'Role deleted'})


# ---------------------------------------------------------------------------
# Auth
# ---------------------------------------------------------------------------

@api.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    username = data.get('username', '').strip()
    password = data.get('password', '').strip()
    stored_username = db.session.get(Setting, 'admin_username')
    stored_password = db.session.get(Setting, 'admin_password')
    valid_user = stored_username.value if stored_username else 'admin'
    valid_pass = stored_password.value if stored_password else 'password123'
    if username == valid_user and password == valid_pass:
        return jsonify({'message': 'Login successful'})
    return jsonify({'error': 'Invalid username or password'}), 401


@api.route('/change-password', methods=['POST'])
def change_password():
    data = request.get_json() or {}
    current = data.get('current_password', '').strip()
    new_pw = data.get('new_password', '').strip()
    if not current or not new_pw:
        return jsonify({'error': 'Both current and new password are required'}), 400
    setting = db.session.get(Setting, 'admin_password')
    if not setting or setting.value != current:
        return jsonify({'error': 'Current password is incorrect'}), 401
    setting.value = new_pw
    db.session.commit()
    return jsonify({'message': 'Password updated successfully'})
