// ChapterNo38&42
/////Q1////////
// function power(a, b) {
//     let result = 1;
//     let isNegative = false;
//     if (b < 0) {
//         isNegative = true;
//         b = -b;
//     }
//     for (let i = 0; i < b; i++) {
//         result *= a;
//     }
//     return isNegative ? 1 / result : result;
// }
// console.log(power(2, 3));   
// console.log(power(5, 0));   
// console.log(power(2, -2));
//////////////////Q2////////////
// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//         return true;
//     } else {
//         return false;
//     }
// }
// const inputYear = prompt("Enter a year:");
// const year = parseInt(inputYear);

// if (isLeapYear(year)) {
//     console.log(year + " is a leap year.");
// } else {
//     console.log(year + " is not a leap year.");
// }
///////Q3///////////
// Function to calculate semi-perimeter
// function calculateS(a, b, c) {
//     return (a + b + c) / 2;
// }

// // Function to calculate area using Heron's formula
// function calculateArea(a, b, c) {
//     const s = calculateS(a, b, c);
//     const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
//     return area;
// }


// const a = 5;
// const b = 6;
// const c = 7;

// const area = calculateArea(a, b, c);
// console.log("Area of the triangle is: " + area);
/////////////Q4///////
// // Function to calculate average
// function calculateAverage(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// // Function to calculate percentage
// function calculatePercentage(m1, m2, m3) {
//     const totalMarks = m1 + m2 + m3;
//     return (totalMarks / 300) * 100;
// }

// // Main function to call the above and display result
// function mainFunction() {
//     // Example marks
//     const subject1 = 85;
//     const subject2 = 78;
//     const subject3 = 92;

//     const average = calculateAverage(subject1, subject2, subject3);
//     const percentage = calculatePercentage(subject1, subject2, subject3);

//     console.log("Average Marks: " + average.toFixed(2));
//     console.log("Percentage: " + percentage.toFixed(2) + "%");
// }

// // Call the main function
// mainFunction();
////////////Q5/////////
// function myIndexOf(str, char) {
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === char) {
//             return i; // Return the index when character is found
//         }
//     }
//     return -1; // Return -1 if character not found
// }

// // Example usage:
// const result1 = myIndexOf("hello", "e");  // Output: 1
// const result2 = myIndexOf("world", "z");  // Output: -1

// console.log("Index of 'e' in 'hello':", result1);
// console.
/////////Q6///////
// function removeVowels(sentence) {
//     // Regular expression to match all vowels (case-insensitive)
//     return sentence.replace(/[aeiouAEIOU]/g, '');
// }

// // Example usage:
// const input = "JavaScript is awesome!";
// const result = removeVowels(input);

// console.log("Original Sentence:", input);
// // console.log("Without Vowels:", result);
// ////////Q7////////
// function countVowelPairs(text) {
//     const vowels = ['a', 'e', 'i', 'o', 'u'];
//     let count = 0;
//     let i = 0;

//     while (i < text.length - 1) {
//         const current = text[i].toLowerCase();
//         const next = text[i + 1].toLowerCase();

//         // Use switch to check if current is a vowel
//         switch (current) {
//             case 'a':
//             case 'e':
//             case 'i':
//             case 'o':
//             case 'u':
//                 // If current is vowel, check next
//                 if (vowels.includes(next)) {
//                     count++;
//                 }
//                 break;
//         }

//         i++;
//     }

//     return count;
// }

// // Example usage
// const sentence = "Pleases read this application and give me gratuity";
// const result = countVowelPairs(sentence);

// console.log("Sentence:", sentence);
// console.log("Number of successive vowels:", result);

// /////////////////////Q8///////
// // Function to convert kilometers to meters
// function toMeters(km) {
//     return km * 1000;
// }

// // Function to convert kilometers to feet
// function toFeet(km) {
//     return km * 3280.84;
// }

// // Function to convert kilometers to inches
// function toInches(km) {
//     return km * 39370.1;
// }

// // Function to convert kilometers to centimeters
// function toCentimeters(km) {
//     return km * 100000;
// }

// // Main function to get input and display all conversions
// function main() {
//     const input = prompt("Enter distance between two cities in kilometers:");
//     const km = parseFloat(input);

//     if (isNaN(km) || km < 0) {
//         console.log("Please enter a valid positive number for distance.");
//         return;
//     }

//     console.log(`Distance in kilometers: ${km} km`);
//     console.log(`In meters: ${toMeters(km)} m`);
//     console.log(`In feet: ${toFeet(km).toFixed(2)} ft`);
//     console.log(`In inches: ${toInches(km).toFixed(2)} in`);
//     console.log(`In centimeters: ${toCentimeters(km)} cm`);
// }

// // Call the main function
// main();
/////////////Q9//////////////
// function calculateOvertimePay(hoursWorked) {
//     const regularHours = 40;
//     const overtimeRate = 12;
    
//     if (hoursWorked <= regularHours) {
//         return 0;
//     }

//     const overtimeHours = hoursWorked - regularHours;
//     return overtimeHours * overtimeRate;
// }

// // Main function to take input and show result
// function main() {
//     const input = prompt("Enter total hours worked:");
//     const hoursWorked = parseInt(input);

//     if (isNaN(hoursWorked) || hoursWorked < 0) {
//         console.log("Please enter a valid non-negative whole number.");
//         return;
//     }

//     const overtimePay = calculateOvertimePay(hoursWorked);
//     console.log(`Overtime pay: Rs. ${overtimePay.toFixed(2)}`);
// }

// // Run the program
// main();
// ////////////////10////////////
// function calculateNotes(amountInHundreds) {
//     // Convert to actual amount
//     let amount = amountInHundreds * 100;

//     if (amount % 10 !== 0) {
//         return "Amount should be in multiples of 10.";
//     }

//     const notes = { hundred: 0, fifty: 0, ten: 0 };

//     // Calculate number of 100 notes
//     notes.hundred = Math.floor(amount / 100);
//     amount %= 100;

//     // Calculate number of 50 notes
//     notes.fifty = Math.floor(amount / 50);
//     amount %= 50;

//     // Calculate number of 10 notes
//     notes.ten = Math.floor(amount / 10);
//     amount %= 10;

//     if (amount !== 0) {
//         return "Cannot dispense the exact amount with available denominations.";
//     }

//     return notes;
// }

// // Main function to take input and display result
// function main() {
//     const input = prompt("Enter the amount to withdraw (in hundreds):");
//     const amountInHundreds = parseInt(input);

//     if (isNaN(amountInHundreds) || amountInHundreds <= 0) {
//         console.log("Please enter a valid positive number.");
//         return;
//     }

//     const result = calculateNotes(amountInHundreds);

//     if (typeof result === "string") {
//         console.log(result);
//     } else {
//         console.log("Currency notes to give:");
//         console.log("100 Rs notes:", result.hundred);
//         console.log("50 Rs notes:", result.fifty);
//         console.log("10 Rs notes:", result.ten);
//     }
// }

// main();
