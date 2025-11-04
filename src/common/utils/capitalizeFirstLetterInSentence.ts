export const capitalizeFistLetterInSentence = (string?: string) => {
  return (string !== "") && (typeof string !== "undefined")
    ? string.replace(/(^\w|\s\w)/g, (m) => m.toUpperCase())
    : "";
};
