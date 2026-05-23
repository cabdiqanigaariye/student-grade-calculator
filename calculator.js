const studentData = JSON.parse(localStorage.getItem("studentMarks"));

const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");
const studentClass = document.getElementById("studentClass");
const marksTable = document.getElementById("marksTable");
const percentageText = document.getElementById("percentage");
const finalGradeText = document.getElementById("finalGrade");

if(studentData){

    studentName.textContent = studentData.name;
    studentId.textContent = studentData.id;
    studentClass.textContent = studentData.class;

    let totalMarks = 0;

    studentData.subjects.forEach(subject => {

        const mark = Number(subject.mark);
        totalMarks += mark;

        let grade = "";

        if(mark >= 90){
            grade = "A";
        }
        else if(mark >= 80){
            grade = "B";
        }
        else if(mark >= 70){
            grade = "C";
        }
        else if(mark >= 60){
            grade = "D";
        }
        else{
            grade = "F";
        }

        const row = `
            <tr>
                <td>${subject.subject}</td>
                <td>${mark}</td>
                <td>${grade}</td>
            </tr>
        `;

        marksTable.innerHTML += row;
    });

    const percentage =
    (totalMarks / (studentData.subjects.length * 100)) * 100;

    percentageText.textContent =
    percentage.toFixed(2) + "%";

    let finalGrade = "";

    if(percentage >= 90){
        finalGrade = "A";
        finalGradeText.className = "grade-a";
    }
    else if(percentage >= 80){
        finalGrade = "B";
        finalGradeText.className = "grade-b";
    }
    else if(percentage >= 70){
        finalGrade = "C";
        finalGradeText.className = "grade-c";
    }
    else if(percentage >= 60){
        finalGrade = "D";
        finalGradeText.className = "grade-d";
    }
    else{
        finalGrade = "F";
        finalGradeText.className = "grade-f";
    }

    finalGradeText.textContent = finalGrade;

}
else{
    alert("No student data found.");
}