class Student {
  constructor(name, gender, age) {
    this.name = name;
    this.gender = gender;
    this.age = age;
    // Храним оценки в виде объекта, где ключ - предмет, значение - массив оценок
    this.marks = {};
  }

  addMark(mark, subject) {
    if (mark < 2 || mark > 5) {
      return; // Если оценка невалидна, метод завершается
    }
    // Проверка наличия предмета. Если нет — создаем пустой массив
    if (!this.marks[subject]) {
      this.marks[subject] = [];
    }
    // Добавляем оценку в массив по нужному предмету
    this.marks[subject].push(mark);
  }

  getAverageBySubject(subject) {
    // Если предмета нет среди оценок, возвращаем 0
    if (!this.marks[subject] || this.marks[subject].length === 0) {
      return 0;
    }
    // Считаем сумму оценок с помощью reduce
    const sum = this.marks[subject].reduce((acc, mark) => acc + mark, 0);
    // Возвращаем средний балл
    return sum / this.marks[subject].length;
  }

  getAverage() {
    const subjects = Object.keys(this.marks);
    // Если оценок нет вообще, возвращаем 0 (защита от деления на ноль)
    if (subjects.length === 0) {
      return 0;
    }
    // Суммируем средние оценки по каждому предмету
    const totalSum = subjects.reduce((acc, subject) => {
      return acc + this.getAverageBySubject(subject);
    }, 0);

    // Возвращаем среднее арифметическое от средних оценок
    return totalSum / subjects.length;
  }
}


