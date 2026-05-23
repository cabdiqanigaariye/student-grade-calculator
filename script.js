document.getElementById("marksForm").addEventListener("submit", function(e){
    e.preventDefault();

    const studentData = {
        name: document.getElementById("studentName").value,
        id: document.getElementById("studentId").value,
        class: document.getElementById("studentClass").value,
        subjects: []
    };

    const subjects = document.querySelectorAll(".subject");
    const marks = document.querySelectorAll(".mark");

    for(let i = 0; i < subjects.length; i++){
        if(subjects[i].value && marks[i].value){
            studentData.subjects.push({
                subject: subjects[i].value,
                mark: marks[i].value
            });
        }
    }

    localStorage.setItem(
        "studentMarks",
        JSON.stringify(studentData)
    );

window.location.href = "calculator.html";
});