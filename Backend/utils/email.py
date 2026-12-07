import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv
import os

load_dotenv()  # load .env

EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASS = os.getenv("EMAIL_PASS")


async def send_email(to: str, subject: str, html_content: str):
    """
    Send an HTML email using Gmail SMTP
    """

    # MIME setup
    msg = MIMEMultipart()
    msg["From"] = f"Fitness-Tracker <{EMAIL_USER}>"
    msg["To"] = to
    msg["Subject"] = subject

    msg.attach(MIMEText(html_content, "html"))

    try:
        # Gmail SMTP
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()  # Secure connection
            server.login(EMAIL_USER, EMAIL_PASS)
            server.sendmail(EMAIL_USER, to, msg.as_string())

    except Exception as e:
        print("Email error:", e)
        raise e

