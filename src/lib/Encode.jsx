export function encodeBase64(data) {
  try {
    const encoded = btoa(data);
    return encoded;
  } catch (error) {
    throw new Error("Failed To Encoded");
  }
}

export function decodeBase64(data) {
  try {
    const decoded = atob(data);
    return decoded;
  } catch (error) {
    throw new Error("Failed To Decode");
  }
}
