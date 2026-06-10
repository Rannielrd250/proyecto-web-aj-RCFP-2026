import pyodbc

def get_connection():
    conex = pyodbc.connect(
        'DRIVER={ODBC Driver 18 for SQL Server};'
        r'SERVER=localhost\SQLEXPRESS;'
        'DATABASE=RannielBD;'
        'Trusted_Connection=yes;'
        'TrustServerCertificate=yes;'
    )
    return conex