"""Keep model protocol fragments out of visible replies and conversation history."""

from unicodedata import normalize


def tool_markup(text):
    # DeepSeek may emit full-width separators, spaces or line breaks in a tag.
    compact = "".join(normalize("NFKC", text).casefold().split()).replace("|", "")
    return any(
        tag in compact
        for tag in ("<dsml", "</dsml", "<tool_call", "</tool_call", "<function_calls>")
    )


def needs_repair(content, calls):
    if content is not None and (not isinstance(content, str) or tool_markup(content)):
        return True
    if calls is None:
        return False
    return not isinstance(calls, list) or not all(
        isinstance(call, dict)
        and call.get("id")
        and isinstance(call.get("function"), dict)
        and isinstance(call["function"].get("name"), str)
        and isinstance(call["function"].get("arguments"), str)
        for call in calls
    )


def visible_messages(messages):
    # Older sessions may contain broken assistant output. Preserve the stored
    # record and any user message, including reports that quote protocol text.
    return [m for m in messages if m["role"] != "assistant" or not tool_markup(m["text"])]
