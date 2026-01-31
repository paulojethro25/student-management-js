const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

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
    return `${s.name} scored ${s.grade}`
}

function showMenu(){
    console.log("\n=== Student Management Menu ===");
    console.log("1. Show top student");
    console.log("2. Show passed students");
    console.log("3. Show all student summaries");
    console.log("4. Add a student");
    console.log("5. Exit");

    rl.question("Choose an option: ", handleMenu);
}

function handleMenu(choice){
    switch(choice.trim()){
        case "1":
            const top = getTopStudent(students);
            console.log("Top student: ", top);
            showMenu();
            break;
        
        case "2":
            const passed = getStudentPassed(students);
            console.log("Students passed: ", passed);
            showMenu();
            break;
        
        case "3":
            console.log("Student Summaries:");
            for(let i = 0; i<students.length; i++){
                console.log(getStudentSummary(students[i]));
            }
            showMenu();
            break;
        
        case "4":
            addStudent();
            break;
        
        case "5":
            console.log("Goodbye!");
            rl.close();
            break
        
        default:
            console.log("Invalid Input");
            showMenu();
    }
}

function addStudent(){
    rl.question("Enter student name: ", (name) => {
        rl.question("Enter student grade: ", (gradeInput) => {
            const grade = Number(gradeInput);

            if(isNaN(grade)){
                console.log("Please input a number.");
            }else{
                students.push({name: name, grade: grade});
                console.log("Student added!");
            }
            showMenu();
        });
    });
}
// console.log("Top student:");
// console.log(getTopStudent(students));

// console.log("\nPassed Students:");
// console.log(getStudentPassed(students));

// console.log("\nStudent Summary:");
// getStudentSummary(students);

showMenu();