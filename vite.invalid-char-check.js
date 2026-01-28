export default function invalidCharCheck() {
  return {
    name: "invalid-char-check",
    enforce: "pre",
    transform(code, id) {
      if (id.includes("node_modules")) return;

      const hasInvalid = /[^\x00-\x7F]/.test(code);
      if (hasInvalid) {
        console.warn("Non-ASCII characters detected in " + id);
      }

      return code;
    }
  };
}
