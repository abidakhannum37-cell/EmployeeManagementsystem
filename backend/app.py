from flask import Flask, jsonify
from flask_cors import CORS
from models import db, Setting, Role
from routes import api

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

CORS(app)
db.init_app(app)
app.register_blueprint(api)


@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "message": "Employee Management System API",
        "version": "1.0.0",
        "endpoints": {
            "employees": "/employees",
            "roles": "/roles",
            "login": "/login",
            "change_password": "/change-password"
        }
    })


@app.errorhandler(404)
def handle_not_found(error):
    return jsonify({"error": "Resource not found"}), 404


@app.errorhandler(400)
def handle_bad_request(error):
    return jsonify({"error": "Bad request"}), 400


with app.app_context():
    db.create_all()

    # Seed default admin credentials on first run
    if not db.session.get(Setting, 'admin_username'):
        db.session.add(Setting(key='admin_username', value='admin'))
        db.session.commit()
    if not db.session.get(Setting, 'admin_password'):
        db.session.add(Setting(key='admin_password', value='password123'))
        db.session.commit()

    # Seed default roles on first run
    if Role.query.count() == 0:
        default_roles = [
            'Engineer', 'Designer', 'Manager',
            'Analyst', 'HR Specialist', 'Sales Representative',
        ]
        for name in default_roles:
            db.session.add(Role(name=name))
        db.session.commit()


if __name__ == "__main__":
    app.run(debug=True)
