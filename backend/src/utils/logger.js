function log(scope, message, extra) {
  const stamp = new Date().toISOString();
  const line = `[${stamp}] [${scope}] ${message}`;

  if (extra !== undefined) {
    console.log(line, extra);
  } else {
    console.log(line);
  }
}

module.exports = { log };
