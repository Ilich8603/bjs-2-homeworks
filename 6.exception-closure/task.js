function parseCount(value) {
  const result = Number.parseFloat(value);
  // Если строку не удалось преобразовать в число — выбрасываем ошибку
  if (Number.isNaN(result)) {
    throw new Error('Невалидное значение');
  }
  return result;
}

function validateCount(value) {
  try {
    return parseCount(value);
  } catch (error) {
    // Если parseCount выбросил ошибку — возвращаем её
    return error;
  }
}

class Triangle {
  constructor(a, b, c) {
    // Проверяем правило существования треугольника
    if (a + b <= c || a + c <= b || b + c <= a) {
      throw new Error('Треугольник с такими сторонами не существует');
    }
    this._a = a;
    this._b = b;
    this._c = c;
  }

  get perimeter() {
    return this._a + this._b + this._c;
  }

  set perimeter(value) {}

  get area() {
    // Формула Герона
    const p = this.perimeter / 2;
    const area = Math.sqrt(
      p * (p - this._a) * (p - this._b) * (p - this._c)
    );
    // Округление до трёх знаков
    return Number(area.toFixed(3));
  }

  set area(value) {}
}

function getTriangle(a, b, c) {
  try {
    return new Triangle(a, b, c);
  } catch (error) {
    // Если треугольник не существует — возвращаем объект с ошибкой
    return {
      get area() {
        return 'Ошибка! Треугольник не существует';
      },
      get perimeter() {
        return 'Ошибка! Треугольник не существует';
      },

      set area(value) {},
      set perimeter(value) {}
    };
  }
}