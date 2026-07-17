let marks = [85, 42, 76, 91, 38, 67, 55, 29, 80, 49];

let max_marks = -Infinity;
let min_marks = Infinity;
let cnt_pass =0;
let cnt_fail = 0;
for (let i = 0; i < marks.length; i++) {

    if (marks[i] > max_marks) {
        max_marks = marks[i];

    }

    if (marks[i] < min_marks) {
        min_marks = marks[i];
    }

    if (marks[i] >= 50) {
        console.log("Student "+ i +"  :" +marks[i]+ " Student has passed");
        cnt_pass++;
    } else {
        console.log("Student"+i+" : "  + marks[i]+" Student has failed");
        cnt_fail++;
    }
}

console.log("Total count of passed student : " + cnt_pass)
console.log("Total count of failed student : " + cnt_fail)
console.log( "Highest marks of student : " +min_marks);
console.log("Minimum marks of the student :"+  max_marks);