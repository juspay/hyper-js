export class MessageElement {
  constructor(options) {
    this.options = options;
  }

  static action(options) {
    if (
      typeof options.label !== "string" ||
      typeof options.onClick !== "function"
    ) {
      throw new TypeError(
        "MessageElement.action requires a label and onClick callback."
      );
    }
    return new MessageElement({ ...options });
  }
}

export function messageContent(strings, ...values) {
  const parts = [strings[0] ?? ""];
  values.forEach((part, index) => {
    if (part instanceof MessageElement) {
      parts.push(part);
    } else if (typeof part === "string" || typeof part === "number") {
      parts.push(String(part));
    } else {
      throw new TypeError("Use MessageElement factories in messageContent.");
    }
    parts.push(strings[index + 1] ?? "");
  });
  return parts;
}
