# @juspay-tech/hyper-js

The `@juspay-tech/hyper-js` package provides seamless integration of HyperSwitch's secure checkout features into your web application. It dynamically loads the required scripts, and initializes the HyperSwitch SDK.

## Installation

Install the package via npm or yarn:

```bash
npm install @juspay-tech/hyper-js
```

or

```bash
yarn add @juspay-tech/hyper-js
```

## Usage

### Importing the Library

```js
import { loadHyper } from "@juspay-tech/hyper-js";
```

### Loading HyperSwitch

The main function, `loadHyper`, dynamically loads the HyperSwitch SDK and initializes it with analytics metadata.

#### Syntax

```js
const hyperPromise = loadHyper("YOUR_PUBLISHABLE_KEY", {
  customBackendUrl: "YOUR_BACKEND_URL",
  // You can configure this as an endpoint for all the api calls such as session, payments, confirm call.
});
```

- **`str`**: A string representing your public key.
- **`option`**: Optional configuration object (`option<JSON.t>`).

#### Example

```js
loadHyper("YOUR_PUBLISHABLE_KEY", None)
->then(instance => {
  // Use the instance for further operations
})
->catch(err => {
  console.error("Failed to load Hyper:", err)
})
```

### Payment Message Actions

Use `MessageElement.action` and the `messageContent` tagged template to build payment messages with clickable actions:

```js
import { loadHyper, MessageElement, messageContent } from "@juspay-tech/hyper-js";

const terms = MessageElement.action({
  label: "Terms & Conditions",
  onClick: () => window.open("https://example.com/terms", "_blank", "noopener"),
  style: { color: "#7C3AED", textDecoration: "underline" },
});

const hyper = await loadHyper("YOUR_PUBLISHABLE_KEY");
const elements = hyper.elements({
  clientSecret: "YOUR_CLIENT_SECRET",
});
const paymentElement = elements.create("payment", {
  paymentMethodsConfig: [
    {
      paymentMethod: "card",
      message: {
        value: messageContent`By paying, you agree to the ${terms}.`,
        elementStyles: { action: { fontWeight: "700" } },
      },
    },
  ],
});
paymentElement.mount("#payment-element");
```

An action requires a string `label` and an `onClick` function. Templates accept actions, strings, and numbers, and retain the action callbacks. You can also build `message.value` as an array of strings and actions.

`message.elementStyles.action` sets defaults for every action; an action's `style` overrides individual properties. Supported style properties are `color`, `fontSize`, `fontWeight`, `fontStyle`, and `textDecoration`. Use `message.displayMode: "hidden"` to hide the message or `"default_sdk_message"` to show the SDK text; `"custom_message"` selects your custom value.

These helpers require a web SDK version with rich payment-message rendering and callback support. The helper exports are JavaScript-only for now; TypeScript declarations are not included.

### Deprecated Function: `loadStripe`

The function `loadStripe` is deprecated and will be removed in future versions. It is a wrapper around `loadHyper` with a warning. Please use `loadHyper` instead.

#### Example

```js
loadStripe("YOUR_PUBLISHABLE_KEY", None);
```

**Warning:** This function will log a deprecation message in the console.

## Features

- Dynamically loads the HyperSwitch SDK based on the environment (Sandbox or Production).
- Ensures that only a single script instance is added to the page.
- Provides an easy-to-use promise-based API.

## Script URLs

The script URL is determined based on your environment and key:

- **Sandbox:** `https://beta.hyperswitch.io/v1/HyperLoader.js`
- **Production:** `https://checkout.hyperswitch.io/v0/HyperLoader.js`
- **Production (EU):** `https://eu.hyperswitch.io/sdk/v1/HyperLoader.js` — requires `env: "PROD_EU"` to be set explicitly; the key-prefix fallback does not select the EU stack.
- **Fallback:** Determines based on the prefix of the provided key (`pk_prd_`).

## Integration Warnings

The `loadHyper` function ensures that the `HyperLoader.js` script is added only once to the page. Adding multiple script tags may lead to unexpected behavior. If a script is already present, the function will issue a warning and use the existing script.

## Development and Contributions

Contributions are welcome! Please ensure that your changes align with the existing code style and add appropriate documentation.

## License

This project is licensed under the Apache License. See the [LICENSE](./LICENSE) file for details.

## Support

For further assistance, please contact [Support](https://github.com/juspay/hyperswitch-web/issues).
