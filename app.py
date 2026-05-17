from flask import Flask, jsonify, render_template, request
import re

import requests

app = Flask(__name__)

CRM_WEBHOOK_URL = "https://example.com/webhooks/crm"
EMAIL_WEBHOOK_URL = "https://example.com/webhooks/email"
CALENDAR_BOOKING_URL = "https://example.com/book/it-risk-triage"


def search_dnsdumpster(target):
    headers = {
        "Pragma": "no-cache",
        "Origin": "https://dnsdumpster.com",
        "Accept-Encoding": "gzip, deflate, br",
        "Accept-Language": "en-US,en;q=0.9,it;q=0.8",
        "User-Agent": "Mozilla/5.0",
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Cache-Control": "no-cache",
        "Referer": "https://dnsdumpster.com/",
        "Connection": "keep-alive",
        "DNT": "1",
    }

    session = requests.Session()
    get_csrf_res = session.get("https://dnsdumpster.com", headers=headers, timeout=20)
    csrf_token = get_csrf_res.cookies["csrftoken"]

    data = {"csrfmiddlewaretoken": csrf_token, "targetip": target, "user": "free"}

    res = session.post(
        "https://dnsdumpster.com/",
        headers=headers,
        data=data,
        cookies={"csrftoken": csrf_token},
        timeout=20,
    )
    subdomain_finder = re.compile(r'">(.*\.' + re.escape(target) + r")<br>")
    links = subdomain_finder.findall(res.text)

    domains = list(set([domain.strip() for domain in links if domain.endswith("." + target)]))

    return domains


@app.route("/")
def index():
    return render_template(
        "index.html",
        crm_webhook_url=CRM_WEBHOOK_URL,
        email_webhook_url=EMAIL_WEBHOOK_URL,
        calendar_booking_url=CALENDAR_BOOKING_URL,
    )


@app.route("/api/search_dns", methods=["POST"])
def api_search_dns():
    data = request.json
    if not data or "target" not in data:
        return jsonify({"error": "Please provide a target domain"}), 400

    target = data["target"]
    domains = search_dnsdumpster(target)
    return jsonify({"domains": domains})


@app.route("/api/submit", methods=["POST"])
def api_submit():
    payload = request.json or {}
    submission_type = payload.get("type", "unknown")
    return jsonify(
        {
            "status": "ok",
            "message": "Submitted successfully.",
            "type": submission_type,
            "integrations": {
                "crmWebhook": CRM_WEBHOOK_URL,
                "emailWebhook": EMAIL_WEBHOOK_URL,
            },
        }
    )


if __name__ == "__main__":
    app.run(debug=True)
