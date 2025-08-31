"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
var Student = /** @class */ (function () {
    function Student(studentID, name) {
        this.studentID = studentID;
        this.name = name;
        this.courses = [];
    }
    Student.prototype.addCourse = function (course) {
        this.courses.push(course);
    };
    Student.prototype.getAverage = function () {
        var total = this.courses.reduce(function (sum, c) { return sum + c.grade; }, 0);
        return this.courses.length > 0 ? total / this.courses.length : 0;
    };
    Student.prototype.display = function () {
        console.log(" \u0E19\u0E31\u0E01\u0E28\u0E36\u0E01\u0E29\u0E32: ".concat(this.name, " (").concat(this.studentID, ")"));
        this.courses.forEach(function (c, i) {
            console.log("   \u0E27\u0E34\u0E0A\u0E32 ".concat(i + 1, ": ").concat(c.name, " - \u0E40\u0E01\u0E23\u0E14 ").concat(c.grade));
        });
        console.log(" \u0E40\u0E01\u0E23\u0E14\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22: ".concat(this.getAverage().toFixed(2), "\n"));
    };
    return Student;
}());
exports.Student = Student;
