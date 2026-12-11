class Student {
  constructor(name, group, course = 2) {
    this.name = name;
    this.group = group;
    this.course = course;
  }
}
module.exports = Student;
