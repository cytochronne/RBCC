"""A1. Fixed departure templates with explicit prerequisites."""


def tasks(j, security, coffee):
    p, flight = j["profile"], j["flight"]
    todo = []

    def add(key, target, label, deadline=None):
        todo.append(
            dict(
                task=key,
                dst=target,
                label=label,
                deadline=deadline,
                requires=[todo[-1]["task"]] if todo else [],
            )
        )

    if not p["online"]:
        add("checkin", "C01-C04", "人工值机", "checkin")
    if p["bag"]:
        add("bag", "B01-B03", "行李托运", "bag")
    add("security", "SEC-" + security, "安检 " + security)
    # The quiet lounge is on the security side of the one-way exit.
    has_drink = coffee or "buy" in j["done"]
    if not has_drink and p["rest"]:
        add("sit", "RS02", "安静休息")
    if flight["international"]:
        add("border", "IM01", "出境检查")
    if p["wc"]:
        add("wc", "WC03", "卫生间")
    if has_drink:
        add("buy", "CF02", "购买咖啡")
        add("sit", "CF02", "休息")
    add("scan", flight["gate"], "登机口检票", "scan")
    add("board", "P" + flight["gate"], "登机")
    return todo
