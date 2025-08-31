"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var student_1 = require("./student");
var course_1 = require("./course");
var studentList = [
    new student_1.Student('6704101407', 'บูรพา'),
    new student_1.Student('6704101397', 'สมชาย'),
    new student_1.Student('6704101336', 'ดลนภัส')
];
// เพิ่ม 4 วิชาแรก
studentList[0].addCourse(new course_1.Course('คณิตศาสตร์', 4.0));
studentList[0].addCourse(new course_1.Course('ภาษาไทย', 4.0));
studentList[0].addCourse(new course_1.Course('วิทยาศาสตร์', 3.5));
studentList[0].addCourse(new course_1.Course('โปรแกรม', 3.5));
studentList[1].addCourse(new course_1.Course('คณิตศาสตร์', 4.0));
studentList[1].addCourse(new course_1.Course('ภาษาไทย', 4.0));
studentList[1].addCourse(new course_1.Course('วิทยาศาสตร์', 4.0));
studentList[1].addCourse(new course_1.Course('โปรแกรม', 3.5));
studentList[2].addCourse(new course_1.Course('คณิตศาสตร์', 4.0));
studentList[2].addCourse(new course_1.Course('ภาษาไทย', 4.0));
studentList[2].addCourse(new course_1.Course('วิทยาศาสตร์', 4.0));
studentList[2].addCourse(new course_1.Course('โปรแกรม', 4.0));
// แสดงข้อมูลก่อนเพิ่ม
console.log('📄 ข้อมูลนักศึกษาก่อนเพิ่มวิชาใหม่:\n');
studentList.forEach(function (s) { return s.display(); });
// เพิ่มวิชาใหม่
studentList[0].addCourse(new course_1.Course('เทคโนโลยีสารสนเทศ', 4.0));
studentList[1].addCourse(new course_1.Course('ปลาสวยงาม', 4.0));
studentList[2].addCourse(new course_1.Course('ภาษาอังกฤษ', 4.0));
// แสดงข้อมูลหลังเพิ่ม
console.log('📄 ข้อมูลนักศึกษาหลังเพิ่มวิชาใหม่:\n');
studentList.forEach(function (s) { return s.display(); });
