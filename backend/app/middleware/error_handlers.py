from sqlalchemy.exc import IntegrityError
from ..utils.responses import api_error


def register_error_handlers(app):
    @app.errorhandler(400)
    def bad_request(err):
        return api_error("Bad request", 400)

    @app.errorhandler(401)
    def unauthorized(err):
        return api_error("Authentication required", 401)

    @app.errorhandler(403)
    def forbidden(err):
        return api_error("Access forbidden", 403)

    @app.errorhandler(404)
    def not_found(err):
        return api_error("Resource not found", 404)

    @app.errorhandler(IntegrityError)
    def integrity_error(err):
        return api_error("Database integrity constraint violated", 409)

    @app.errorhandler(Exception)
    def unhandled_exception(err):
        app.logger.exception("Unhandled exception: %s", err)
        return api_error("Internal server error", 500)
