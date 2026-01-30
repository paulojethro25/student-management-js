const students = [
    {name: "Student 1", grade: 91 },
    {name: "Student 2", grade: 90},
    {name: "Student 3", grade: 92},
    {name: "Student 4", grade: 74},
]

function getTopStudent(s){
    let top = s[0];
    for(let i = 1; i < s.length; i++){
        if(s[i].grade > top.grade){
            top = s[i];
        }
    }
    return top;
}

function getStudentPassed(s){
    let passed = [];
    for(let i = 0; i<s.length; i++){
       if(s[i].grade >= 75){
        passed.push(s[i]);
       }
    }
    return passed;
}

function getStudentSummary(s){
    for(let i = 0; i<s.length; i++){
        console.log(`${s[i].name} scored ${s[i].grade}`);
    }
}
console.log("Top student:");
console.log(getTopStudent(students));

console.log("\nPassed Students:");
console.log(getStudentPassed(students));

console.log("\nStudent Summary:");
getStudentSummary(students);