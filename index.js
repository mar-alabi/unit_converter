/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

// Select all DOM elements
const inputEl = document.getElementById("convert-value");
const lengthEl = document.getElementById("length");
const volumeEl = document.getElementById("volume");
const massEl = document.getElementById("mass");
const convertBtn = document.getElementById("convert-btn");

// Declare conversion values
const meterToFeet = 3.281;
const literToGallon = 0.264;
const kgToPound = 2.204;

convertBtn.addEventListener("click", function () {
  let baseValue = inputEl.value;

  lengthEl.textContent = `
  ${baseValue} meter = ${(baseValue * meterToFeet).toFixed(3)} feet 
  | 
  ${baseValue} feet = ${(baseValue / meterToFeet).toFixed(3)} meter`;

  volumeEl.textContent = `
  ${baseValue} liter = ${(baseValue * literToGallon).toFixed(3)} gallon 
  | 
  ${baseValue} gallon = ${(baseValue / literToGallon).toFixed(3)} liter`;

  massEl.textContent = `
  ${baseValue} kg = ${(baseValue * kgToPound).toFixed(3)} pound 
  | 
  ${baseValue} pound = ${(baseValue / kgToPound).toFixed(3)} kg`;
});
