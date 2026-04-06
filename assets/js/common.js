function commonNameChange() {
  const nameInput = document.getElementById("fullName");
  nameInput.value = capitalizeFirstLetters(nameInput.value);
}
function capitalizeFirstLetters(str) {
  return str.replace(/\b\w/g, function(match) {
    return match.toUpperCase();
  });
}