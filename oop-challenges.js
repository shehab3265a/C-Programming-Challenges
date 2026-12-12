(function (global) {
  'use strict';

  const OOP_TRACKS = [
    // C# OOP Tracks (4 pillars)
    {
      key: 'csharp-oop-classes',
      language: 'csharp',
      languageLabel: 'C#',
      title: '1. C# Classes & Constructors',
      ar: 'الأصناف والكائنات والبُناة في C#',
      desc: 'بناء الأصناف، تعدد البُناة Constructor Overloading، والكلمة المفتاحية static',
      icon: 'fa-cubes',
      questions: [
        {
          id: 'cs-oop-1',
          difficulty: 'easy',
          title: '1: تعريف صنف Book وإنشاء كائنات متعددة',
          description: 'أنشئ صنفاً باسم Book يحتوي على العنوان والمؤلف وعدد الصفحات، مع دالة DisplayInfo لطباعة بيانات الكتاب في وحدة التحكم.',
          tags: ['Classes', 'Objects', 'Methods'],
          solution: `using System;

namespace OopChallenges
{
    public class Book
    {
        public string Title;
        public string Author;
        public int Pages;

        public void DisplayInfo()
        {
            Console.WriteLine($"Book: {Title} by {Author} ({Pages} pages)");
        }
    }

    class Program
    {
        static void Main()
        {
            Book b1 = new Book { Title = "Clean Code", Author = "Robert Martin", Pages = 464 };
            b1.DisplayInfo();
        }
    }
}`
        },
        {
          id: 'cs-oop-2',
          difficulty: 'easy',
          title: '2: تعدد البُناة (Constructor Overloading)',
          description: 'صمّم صنف Rectangle يدعم بناء مستطيل بقيم افتراضية (1×1)، أو مربع بضلع واحد، أو مستطيل بعرض وارتفاع محددين مع حساب المساحة.',
          tags: ['Constructors', 'Overloading', 'this'],
          solution: `using System;

namespace OopChallenges
{
    public class Rectangle
    {
        public double Width { get; }
        public double Height { get; }

        public Rectangle() : this(1.0, 1.0) { }
        public Rectangle(double side) : this(side, side) { }
        public Rectangle(double width, double height)
        {
            Width = width;
            Height = height;
        }

        public double Area() => Width * Height;
    }

    class Program
    {
        static void Main()
        {
            var r1 = new Rectangle();
            var r2 = new Rectangle(5);
            var r3 = new Rectangle(4, 6);
            Console.WriteLine($"Areas: {r1.Area()}, {r2.Area()}, {r3.Area()}");
        }
    }
}`
        },
        {
          id: 'cs-oop-3',
          difficulty: 'medium',
          title: '3: عداد الكائنات باستخدام الأعضاء الساكنة (Static)',
          description: 'أنشئ صنف Student يتتبع تلقائياً إجمالي عدد الطلاب المسجلين باستخدام static field ودالة static GetTotalCount.',
          tags: ['Static', 'Counter', 'Constructors'],
          solution: `using System;

namespace OopChallenges
{
    public class Student
    {
        private static int _count = 0;
        public int Id { get; }
        public string Name { get; }

        public Student(string name)
        {
            _count++;
            Id = _count;
            Name = name;
        }

        public static int GetTotalCount() => _count;
    }

    class Program
    {
        static void Main()
        {
            var s1 = new Student("Omar");
            var s2 = new Student("Sara");
            Console.WriteLine($"Student #{s2.Id}: {s2.Name}");
            Console.WriteLine($"Total Students: {Student.GetTotalCount()}");
        }
    }
}`
        },
        {
          id: 'cs-oop-4',
          difficulty: 'medium',
          title: '4: باني النسخ (Copy Constructor) وحماية المرجع',
          description: 'نفّذ صنف UserProfile يدعم Copy Constructor لإنشاء نسخة مستقلة من الكائن دون مشاركة نفس المرجع.',
          tags: ['Copy Constructor', 'Memory', 'C# OOP'],
          solution: `using System;

namespace OopChallenges
{
    public class UserProfile
    {
        public string Username { get; set; }
        public string Role { get; set; }

        public UserProfile(string username, string role)
        {
            Username = username;
            Role = role;
        }

        public UserProfile(UserProfile other)
        {
            Username = other.Username;
            Role = other.Role;
        }
    }

    class Program
    {
        static void Main()
        {
            var original = new UserProfile("ahmed", "Admin");
            var clone = new UserProfile(original);
            clone.Role = "Editor";
            Console.WriteLine($"{original.Username}: {original.Role}");
            Console.WriteLine($"{clone.Username}: {clone.Role}");
        }
    }
}`
        }
      ]
    },
    {
      key: 'csharp-oop-encapsulation',
      language: 'csharp',
      languageLabel: 'C#',
      title: '2. C# Encapsulation & Properties',
      ar: 'التغليف والخصائص والمُفهرسات في C#',
      desc: 'تطبيق التغليف عبر Properties والتحقق من البيانات و Indexers و Records',
      icon: 'fa-shield-halved',
      questions: [
        {
          id: 'cs-oop-5',
          difficulty: 'easy',
          title: '5: تغليف الحساب البنكي (BankAccount Encapsulation)',
          description: 'أنشئ صنف BankAccount يخفي الرصيد في حقل خاص، ويسمح بالإيداع والسحب فقط عبر دوال تمنع القيم السالبة أو السحب الزائد عن الرصيد.',
          tags: ['Encapsulation', 'Private', 'Validation'],
          solution: `using System;

namespace OopChallenges
{
    public class BankAccount
    {
        private decimal _balance;
        public string Owner { get; }

        public BankAccount(string owner, decimal initialBalance)
        {
            Owner = owner;
            _balance = initialBalance >= 0 ? initialBalance : 0;
        }

        public decimal Balance => _balance;

        public void Deposit(decimal amount)
        {
            if (amount <= 0) throw new ArgumentException("Amount must be positive");
            _balance += amount;
        }

        public bool Withdraw(decimal amount)
        {
            if (amount <= 0 || amount > _balance) return false;
            _balance -= amount;
            return true;
        }
    }

    class Program
    {
        static void Main()
        {
            var acc = new BankAccount("Mona", 500);
            acc.Deposit(250);
            acc.Withdraw(100);
            Console.WriteLine($"{acc.Owner} Balance: {acc.Balance}");
        }
    }
}`
        },
        {
          id: 'cs-oop-6',
          difficulty: 'medium',
          title: '6: التحقق داخل الخصائص (Properties Validation)',
          description: 'صمّم صنف Temperature بخاصية Celsius ترفض درجات الحرارة الأقل من الصفر المطلق (-273.15) مع خاصية محسوبة Fahrenheit.',
          tags: ['Properties', 'Getter/Setter', 'Computed'],
          solution: `using System;

namespace OopChallenges
{
    public class Temperature
    {
        private double _celsius;

        public double Celsius
        {
            get => _celsius;
            set
            {
                if (value < -273.15)
                    throw new ArgumentOutOfRangeException(nameof(value), "Below absolute zero");
                _celsius = value;
            }
        }

        public double Fahrenheit => (_celsius * 9.0 / 5.0) + 32.0;
    }

    class Program
    {
        static void Main()
        {
            var temp = new Temperature { Celsius = 25 };
            Console.WriteLine($"{temp.Celsius} C = {temp.Fahrenheit} F");
        }
    }
}`
        },
        {
          id: 'cs-oop-7',
          difficulty: 'medium',
          title: '7: المُفهرسات (Indexers) في C#',
          description: 'نفّذ صنف GradeBook يحتوي على مصفوفة درجات خاصة، ويتيح قراءة وتعديل الدرجة مباشرة عبر الفهرس book[index] مع فحص الحدود.',
          tags: ['Indexer', 'Encapsulation', 'Arrays'],
          solution: `using System;

namespace OopChallenges
{
    public class GradeBook
    {
        private readonly int[] _grades = new int[5];

        public int this[int index]
        {
            get
            {
                if (index < 0 || index >= _grades.Length)
                    throw new IndexOutOfRangeException();
                return _grades[index];
            }
            set
            {
                if (index < 0 || index >= _grades.Length)
                    throw new IndexOutOfRangeException();
                _grades[index] = Math.Clamp(value, 0, 100);
            }
        }
    }

    class Program
    {
        static void Main()
        {
            var grades = new GradeBook();
            grades[0] = 95;
            grades[1] = 120; // clamped to 100
            Console.WriteLine($"Grades: {grades[0]}, {grades[1]}");
        }
    }
}`
        },
        {
          id: 'cs-oop-8',
          difficulty: 'hard',
          title: '8: الكائنات غير القابلة للتعديل (Immutable Record)',
          description: 'استخدم record و init-only properties لبناء نموذج ProductTransaction غير قابل للتعديل بعد إنشائه مع دعم التعبير with.',
          tags: ['Immutability', 'Record', 'init'],
          solution: `using System;

namespace OopChallenges
{
    public record ProductTransaction(string Sku, int Quantity, decimal UnitPrice)
    {
        public decimal Total => Quantity * UnitPrice;
    }

    class Program
    {
        static void Main()
        {
            var tx1 = new ProductTransaction("C-101", 2, 150m);
            var tx2 = tx1 with { Quantity = 4 };
            Console.WriteLine($"TX1 Total: {tx1.Total}, TX2 Total: {tx2.Total}");
        }
    }
}`
        }
      ]
    },
    {
      key: 'csharp-oop-inheritance',
      language: 'csharp',
      languageLabel: 'C#',
      title: '3. C# Inheritance & Polymorphism',
      ar: 'الوراثة وتعدد الأشكال في C#',
      desc: 'وراثة الأصناف، استدعاء base، ودوال virtual و override لتعدد الأشكال',
      icon: 'fa-sitemap',
      questions: [
        {
          id: 'cs-oop-9',
          difficulty: 'easy',
          title: '9: الوراثة الأساسية واستدعاء base',
          description: 'أنشئ صنفاً أساسياً Employee وصنفاً مشتقاً Developer يضيف لغة البرمجة المفضلة ويمرر الاسم والراتب عبر base.',
          tags: ['Inheritance', 'base', 'C# OOP'],
          solution: `using System;

namespace OopChallenges
{
    public class Employee
    {
        public string Name { get; }
        public decimal Salary { get; }

        public Employee(string name, decimal salary)
        {
            Name = name;
            Salary = salary;
        }
    }

    public class Developer : Employee
    {
        public string PrimaryLanguage { get; }

        public Developer(string name, decimal salary, string lang) : base(name, salary)
        {
            PrimaryLanguage = lang;
        }

        public void PrintDetails()
        {
            Console.WriteLine($"{Name} ({PrimaryLanguage}) - Salary: {Salary}");
        }
    }

    class Program
    {
        static void Main()
        {
            var dev = new Developer("Youssef", 12000m, "C#");
            dev.PrintDetails();
        }
    }
}`
        },
        {
          id: 'cs-oop-10',
          difficulty: 'medium',
          title: '10: تعدد الأشكال باستخدام virtual و override',
          description: 'أنشئ مصفوفة من Notification تحتوي على EmailNotification و SmsNotification واستدعِ Send() لكل عنصر بتعدد الأشكال.',
          tags: ['Polymorphism', 'virtual', 'override'],
          solution: `using System;

namespace OopChallenges
{
    public class Notification
    {
        public virtual void Send(string message)
        {
            Console.WriteLine($"Notification: {message}");
        }
    }

    public class EmailNotification : Notification
    {
        public override void Send(string message)
        {
            Console.WriteLine($"[EMAIL] {message}");
        }
    }

    public class SmsNotification : Notification
    {
        public override void Send(string message)
        {
            Console.WriteLine($"[SMS] {message}");
        }
    }

    class Program
    {
        static void Main()
        {
            Notification[] channels = { new EmailNotification(), new SmsNotification() };
            foreach (var ch in channels)
                ch.Send("Order confirmed!");
        }
    }
}`
        },
        {
          id: 'cs-oop-11',
          difficulty: 'medium',
          title: '11: حساب الرواتب المتعدد (Payroll Polymorphism)',
          description: 'طوّر نظام رواتب يحتوي على FullTimeEmployee و PartTimeEmployee يعيد كل منهما حساب راتبه عبر إعادة تعريف CalculatePay().',
          tags: ['Polymorphism', 'override', 'Payroll'],
          solution: `using System;
using System.Collections.Generic;

namespace OopChallenges
{
    public class Staff
    {
        public string Name { get; }
        public Staff(string name) => Name = name;
        public virtual decimal CalculatePay() => 0m;
    }

    public class FullTimeStaff : Staff
    {
        private readonly decimal _monthly;
        public FullTimeStaff(string name, decimal monthly) : base(name) => _monthly = monthly;
        public override decimal CalculatePay() => _monthly;
    }

    public class HourlyStaff : Staff
    {
        private readonly decimal _rate;
        private readonly int _hours;
        public HourlyStaff(string name, decimal rate, int hours) : base(name)
        {
            _rate = rate;
            _hours = hours;
        }
        public override decimal CalculatePay() => _rate * _hours;
    }

    class Program
    {
        static void Main()
        {
            var team = new List<Staff>
            {
                new FullTimeStaff("Ali", 8000m),
                new HourlyStaff("Nour", 60m, 100)
            };
            foreach (var member in team)
                Console.WriteLine($"{member.Name}: {member.CalculatePay()}");
        }
    }
}`
        },
        {
          id: 'cs-oop-12',
          difficulty: 'hard',
          title: '12: منع التوريث وإخفاء الدوال (sealed vs override)',
          description: 'وضّح استخدام الكلمة المفتاحية sealed على دالة معاد تعريفها لمنع الأصناف الفرعية اللاحقة من تغيير سلوكها.',
          tags: ['sealed', 'Inheritance', 'override'],
          solution: `using System;

namespace OopChallenges
{
    public class PaymentGateway
    {
        public virtual void Process(decimal amount) => Console.WriteLine($"Base: {amount}");
    }

    public class VerifiedGateway : PaymentGateway
    {
        public sealed override void Process(decimal amount)
        {
            Console.WriteLine($"Verified & Signed Payment: {amount}");
        }
    }

    public sealed class FinalStripeGateway : VerifiedGateway
    {
        // Cannot override Process() because it is sealed
    }

    class Program
    {
        static void Main()
        {
            PaymentGateway gw = new FinalStripeGateway();
            gw.Process(299.99m);
        }
    }
}`
        }
      ]
    },
    {
      key: 'csharp-oop-abstraction',
      language: 'csharp',
      languageLabel: 'C#',
      title: '4. C# Abstraction, Interfaces & Patterns',
      ar: 'التجريد والواجهات وأنماط التصميم في C#',
      desc: 'الأصناف المجردة abstract، الواجهات المتعددة interface، وحقن التبعية',
      icon: 'fa-diagram-project',
      questions: [
        {
          id: 'cs-oop-13',
          difficulty: 'medium',
          title: '13: الأصناف المجردة (Abstract Shapes)',
          description: 'أنشئ صنفاً مجرداً Shape يحتوي على دالة مجردة GetArea() وأخرى اعتيادية Describe()، ثم طبّقه في Circle و Triangle.',
          tags: ['Abstract', 'Polymorphism', 'Geometry'],
          solution: `using System;

namespace OopChallenges
{
    public abstract class Shape
    {
        public abstract string Name { get; }
        public abstract double GetArea();

        public void Describe()
        {
            Console.WriteLine($"{Name} Area = {GetArea():F2}");
        }
    }

    public class Circle : Shape
    {
        private readonly double _radius;
        public Circle(double radius) => _radius = radius;
        public override string Name => "Circle";
        public override double GetArea() => Math.PI * _radius * _radius;
    }

    class Program
    {
        static void Main()
        {
            Shape s = new Circle(4.0);
            s.Describe();
        }
    }
}`
        },
        {
          id: 'cs-oop-14',
          difficulty: 'medium',
          title: '14: تطبيق أكثر من واجهة (Multiple Interfaces)',
          description: 'أنشئ واجهتين IPrintable و IExportable وطبّقهما معاً في صنف InvoiceReport.',
          tags: ['Interface', 'Multiple Inheritance', 'C#'],
          solution: `using System;

namespace OopChallenges
{
    public interface IPrintable
    {
        void Print();
    }

    public interface IExportable
    {
        string ExportCsv();
    }

    public class InvoiceReport : IPrintable, IExportable
    {
        public int InvoiceId { get; }
        public decimal Amount { get; }

        public InvoiceReport(int id, decimal amount)
        {
            InvoiceId = id;
            Amount = amount;
        }

        public void Print() => Console.WriteLine($"Invoice #{InvoiceId}: {Amount}");
        public string ExportCsv() => $"{InvoiceId},{Amount}";
    }

    class Program
    {
        static void Main()
        {
            var report = new InvoiceReport(42, 750m);
            report.Print();
            Console.WriteLine("CSV: " + report.ExportCsv());
        }
    }
}`
        },
        {
          id: 'cs-oop-15',
          difficulty: 'hard',
          title: '15: التركيب وحقن التبعية (Composition & DI)',
          description: 'طبّق مبدأ Dependency Inversion عبر تمرير واجهة ILogger إلى OrderService بدلاً من الاعتماد على صنف ثابت.',
          tags: ['DI', 'Composition', 'SOLID'],
          solution: `using System;

namespace OopChallenges
{
    public interface ILogger
    {
        void Log(string message);
    }

    public class ConsoleLogger : ILogger
    {
        public void Log(string message) => Console.WriteLine($"[LOG] {message}");
    }

    public class OrderService
    {
        private readonly ILogger _logger;
        public OrderService(ILogger logger) => _logger = logger;

        public void PlaceOrder(string item)
        {
            _logger.Log($"Placed order for {item}");
        }
    }

    class Program
    {
        static void Main()
        {
            var service = new OrderService(new ConsoleLogger());
            service.PlaceOrder("Mechanical Keyboard");
        }
    }
}`
        },
        {
          id: 'cs-oop-16',
          difficulty: 'hard',
          title: '16: نمط المصنع (Factory Pattern) في C#',
          description: 'صمّم PaymentFactory ينشئ كائن الدفع المناسب (CreditCard أو Wallet) بناءً على النوع عبر واجهة IPaymentMethod.',
          tags: ['Factory Pattern', 'Design Patterns', 'Interface'],
          solution: `using System;

namespace OopChallenges
{
    public interface IPaymentMethod
    {
        void Pay(decimal amount);
    }

    public class CardPayment : IPaymentMethod
    {
        public void Pay(decimal amount) => Console.WriteLine($"Paid {amount} via Card");
    }

    public class WalletPayment : IPaymentMethod
    {
        public void Pay(decimal amount) => Console.WriteLine($"Paid {amount} via Wallet");
    }

    public static class PaymentFactory
    {
        public static IPaymentMethod Create(string type) => type.ToLower() switch
        {
            "card" => new CardPayment(),
            "wallet" => new WalletPayment(),
            _ => throw new ArgumentException("Unknown payment method")
        };
    }

    class Program
    {
        static void Main()
        {
            IPaymentMethod method = PaymentFactory.Create("wallet");
            method.Pay(199.5m);
        }
    }
}`
        }
      ]
    },

    // Java OOP Tracks (4 pillars)
    {
      key: 'java-oop-classes',
      language: 'java',
      languageLabel: 'Java',
      title: '1. Java Classes & Constructors',
      ar: 'الأصناف والكائنات والبُناة في Java',
      desc: 'تعريف الأصناف، Constructor Chaining بـ this()، والأعضاء static و toString',
      icon: 'fa-cubes',
      questions: [
        {
          id: 'java-oop-1',
          difficulty: 'easy',
          title: '1: صنف Car وبناء الكائنات في Java',
          description: 'أنشئ صنف Car يحتوي على الموديل وسنة الصنع مع باني مخصص ودالة displayInfo() لطباعة تفاصيل السيارة.',
          tags: ['Classes', 'Objects', 'Java OOP'],
          solution: `public class Main {
    static class Car {
        String model;
        int year;

        Car(String model, int year) {
            this.model = model;
            this.year = year;
        }

        void displayInfo() {
            System.out.println("Car: " + model + " (" + year + ")");
        }
    }

    public static void main(String[] args) {
        Car myCar = new Car("Toyota Corolla", 2025);
        myCar.displayInfo();
    }
}`
        },
        {
          id: 'java-oop-2',
          difficulty: 'easy',
          title: '2: تسلسل البُناة باستخدام this()',
          description: 'نفّذ Constructor Overloading و Chaining في صنف Box لإنشاء مكعب أو متوازي مستطيلات وحساب حجمه.',
          tags: ['Constructors', 'this()', 'Overloading'],
          solution: `public class Main {
    static class Box {
        double w, h, d;

        Box() {
            this(1.0, 1.0, 1.0);
        }

        Box(double side) {
            this(side, side, side);
        }

        Box(double w, double h, double d) {
            this.w = w;
            this.h = h;
            this.d = d;
        }

        double volume() {
            return w * h * d;
        }
    }

    public static void main(String[] args) {
        Box cube = new Box(3.0);
        Box rect = new Box(2.0, 4.0, 5.0);
        System.out.println("Cube: " + cube.volume() + ", Rect: " + rect.volume());
    }
}`
        },
        {
          id: 'java-oop-3',
          difficulty: 'medium',
          title: '3: تتبع الكائنات بالأعضاء الساكنة (static)',
          description: 'أنشئ صنف Account يولّد رقماً تسلسلياً تلقائياً لكل حساب جديد باستخدام متغير static مشترك.',
          tags: ['static', 'Constructors', 'Java'],
          solution: `public class Main {
    static class Account {
        private static int nextId = 1001;
        private final int id;
        private final String owner;

        Account(String owner) {
            this.id = nextId++;
            this.owner = owner;
        }

        public static int getCreatedCount() {
            return nextId - 1001;
        }

        @Override
        public String toString() {
            return "Account#" + id + " [" + owner + "]";
        }
    }

    public static void main(String[] args) {
        Account a1 = new Account("Khaled");
        Account a2 = new Account("Laila");
        System.out.println(a1);
        System.out.println(a2);
        System.out.println("Total created: " + Account.getCreatedCount());
    }
}`
        },
        {
          id: 'java-oop-4',
          difficulty: 'medium',
          title: '4: إعادة تعريف equals و toString',
          description: 'أنشئ صنف Point(x, y) وأعد تعريف دالتي equals() و toString() لمقارنة نقطتين حسب الإحداثيات لا حسب المرجع.',
          tags: ['equals', 'toString', 'Object'],
          solution: `import java.util.Objects;

public class Main {
    static class Point {
        private final int x;
        private final int y;

        Point(int x, int y) {
            this.x = x;
            this.y = y;
        }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof Point)) return false;
            Point other = (Point) o;
            return x == other.x && y == other.y;
        }

        @Override
        public int hashCode() {
            return Objects.hash(x, y);
        }

        @Override
        public String toString() {
            return "(" + x + ", " + y + ")";
        }
    }

    public static void main(String[] args) {
        Point p1 = new Point(3, 4);
        Point p2 = new Point(3, 4);
        System.out.println(p1 + " equals p2? " + p1.equals(p2));
    }
}`
        }
      ]
    },
    {
      key: 'java-oop-encapsulation',
      language: 'java',
      languageLabel: 'Java',
      title: '2. Java Encapsulation & Immutability',
      ar: 'التغليف وحماية البيانات في Java',
      desc: 'المعدّلات private/protected، دوال Getters/Setters، وبناء الأصناف الثابتة',
      icon: 'fa-shield-halved',
      questions: [
        {
          id: 'java-oop-5',
          difficulty: 'easy',
          title: '5: تغليف بيانات الطالب (Getters & Setters)',
          description: 'صمّم صنف Student بحقول private للاسم والمعدل التراكمي، بحيث يرفض setGpa أي قيمة خارج النطاق 0.0 إلى 4.0.',
          tags: ['Encapsulation', 'Getters', 'Setters'],
          solution: `public class Main {
    static class Student {
        private String name;
        private double gpa;

        Student(String name, double gpa) {
            this.name = name;
            setGpa(gpa);
        }

        public String getName() { return name; }

        public double getGpa() { return gpa; }

        public void setGpa(double gpa) {
            if (gpa < 0.0 || gpa > 4.0) {
                throw new IllegalArgumentException("GPA must be between 0.0 and 4.0");
            }
            this.gpa = gpa;
        }
    }

    public static void main(String[] args) {
        Student s = new Student("Salma", 3.85);
        System.out.println(s.getName() + " GPA: " + s.getGpa());
    }
}`
        },
        {
          id: 'java-oop-6',
          difficulty: 'medium',
          title: '6: تغليف الحساب البنكي مع سجل العمليات',
          description: 'أنشئ صنف Wallet يمنع تعديل الرصيد مباشرة ويعرض الرصيد وسجل الحركات للقراءة فقط.',
          tags: ['Encapsulation', 'Collections', 'Validation'],
          solution: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    static class Wallet {
        private double balance;
        private final List<String> history = new ArrayList<>();

        public void deposit(double amount) {
            if (amount <= 0) throw new IllegalArgumentException("Invalid deposit");
            balance += amount;
            history.add("+" + amount);
        }

        public boolean withdraw(double amount) {
            if (amount <= 0 || amount > balance) return false;
            balance -= amount;
            history.add("-" + amount);
            return true;
        }

        public double getBalance() { return balance; }

        public List<String> getHistory() {
            return Collections.unmodifiableList(history);
        }
    }

    public static void main(String[] args) {
        Wallet w = new Wallet();
        w.deposit(300);
        w.withdraw(120);
        System.out.println("Balance: " + w.getBalance() + " | History: " + w.getHistory());
    }
}`
        },
        {
          id: 'java-oop-7',
          difficulty: 'medium',
          title: '7: صنف ثابت غير قابل للتعديل (Immutable Class)',
          description: 'أنشئ صنفاً نهائياً ImmutableConfig بجميع حقوله final بدون Setters مع إرجاع نسخة جديدة عند التحديث.',
          tags: ['final', 'Immutability', 'Java OOP'],
          solution: `public class Main {
    static final class ImmutableConfig {
        private final String host;
        private final int port;

        ImmutableConfig(String host, int port) {
            this.host = host;
            this.port = port;
        }

        public String getHost() { return host; }
        public int getPort() { return port; }

        public ImmutableConfig withPort(int newPort) {
            return new ImmutableConfig(this.host, newPort);
        }
    }

    public static void main(String[] args) {
        ImmutableConfig cfg = new ImmutableConfig("localhost", 8080);
        ImmutableConfig updated = cfg.withPort(3000);
        System.out.println(cfg.getPort() + " -> " + updated.getPort());
    }
}`
        },
        {
          id: 'java-oop-8',
          difficulty: 'hard',
          title: '8: الأصناف الداخلية وتغليف المنطق (Inner Classes)',
          description: 'استخدم Static Nested Builder Class لبناء كائن HttpRequest بمرونة وأمان مع تغليف الباني الأساسي.',
          tags: ['Builder Pattern', 'Inner Class', 'Encapsulation'],
          solution: `public class Main {
    static class HttpRequest {
        private final String url;
        private final String method;
        private final int timeoutMs;

        private HttpRequest(Builder builder) {
            this.url = builder.url;
            this.method = builder.method;
            this.timeoutMs = builder.timeoutMs;
        }

        static class Builder {
            private final String url;
            private String method = "GET";
            private int timeoutMs = 5000;

            Builder(String url) { this.url = url; }
            Builder method(String m) { this.method = m; return this; }
            Builder timeout(int ms) { this.timeoutMs = ms; return this; }
            HttpRequest build() { return new HttpRequest(this); }
        }

        @Override
        public String toString() {
            return method + " " + url + " (" + timeoutMs + "ms)";
        }
    }

    public static void main(String[] args) {
        HttpRequest req = new HttpRequest.Builder("https://api.example.com")
            .method("POST")
            .timeout(3000)
            .build();
        System.out.println(req);
    }
}`
        }
      ]
    },
    {
      key: 'java-oop-inheritance',
      language: 'java',
      languageLabel: 'Java',
      title: '3. Java Inheritance & Polymorphism',
      ar: 'الوراثة وتعدد الأشكال في Java',
      desc: 'الكلمة المفتاحية extends و super، وإعادة التعريف @Override وتعدد الأشكال',
      icon: 'fa-sitemap',
      questions: [
        {
          id: 'java-oop-9',
          difficulty: 'easy',
          title: '9: الوراثة واستدعاء الباني الأب super()',
          description: 'أنشئ صنفاً أباً Animal وصنفاً ابناً Dog يرث الاسم ويمرره عبر super() مع دالة speak().',
          tags: ['extends', 'super', 'Inheritance'],
          solution: `public class Main {
    static class Animal {
        protected final String name;

        Animal(String name) {
            this.name = name;
        }

        void speak() {
            System.out.println(name + " makes a sound");
        }
    }

    static class Dog extends Animal {
        Dog(String name) {
            super(name);
        }

        @Override
        void speak() {
            System.out.println(name + " says: Woof!");
        }
    }

    public static void main(String[] args) {
        Animal pet = new Dog("Rex");
        pet.speak();
    }
}`
        },
        {
          id: 'java-oop-10',
          difficulty: 'medium',
          title: '10: الربط الديناميكي للأشكال الهندسية (Polymorphism)',
          description: 'أنشئ مصفوفة من Shape تضم Circle و Rectangle واحسب مجموع المساحات باستخدام Runtime Polymorphism.',
          tags: ['Polymorphism', '@Override', 'Dynamic Dispatch'],
          solution: `public class Main {
    static class Shape {
        double area() { return 0; }
    }

    static class Circle extends Shape {
        private final double r;
        Circle(double r) { this.r = r; }

        @Override
        double area() { return Math.PI * r * r; }
    }

    static class Rectangle extends Shape {
        private final double w, h;
        Rectangle(double w, double h) { this.w = w; this.h = h; }

        @Override
        double area() { return w * h; }
    }

    public static void main(String[] args) {
        Shape[] shapes = { new Circle(3), new Rectangle(4, 5) };
        double total = 0;
        for (Shape s : shapes) total += s.area();
        System.out.printf("Total Area: %.2f%n", total);
    }
}`
        },
        {
          id: 'java-oop-11',
          difficulty: 'medium',
          title: '11: التحقق من النوع الفعلي بـ instanceof',
          description: 'تدرّب على التمييز بين الكائنات الفرعية داخل قائمة Media باستخدام instanceof والوصول لخصائص كل نوع بأمان.',
          tags: ['instanceof', 'Casting', 'Hierarchy'],
          solution: `public class Main {
    static class Media {
        String title;
        Media(String title) { this.title = title; }
    }

    static class Video extends Media {
        int durationSec;
        Video(String title, int durationSec) {
            super(title);
            this.durationSec = durationSec;
        }
    }

    static class Article extends Media {
        int words;
        Article(String title, int words) {
            super(title);
            this.words = words;
        }
    }

    public static void main(String[] args) {
        Media[] items = { new Video("Java OOP", 600), new Article("Pointers Guide", 1200) };
        for (Media m : items) {
            if (m instanceof Video v) {
                System.out.println("Video: " + v.title + " (" + v.durationSec + "s)");
            } else if (m instanceof Article a) {
                System.out.println("Article: " + a.title + " (" + a.words + " words)");
            }
        }
    }
}`
        },
        {
          id: 'java-oop-12',
          difficulty: 'hard',
          title: '12: التعدد الشكلي في حساب الخصومات (Method Dispatch)',
          description: 'طبّق هرمية DiscountStrategy بحيث يطبق RegularCustomer و VipCustomer حساب خصم مختلف لنفس الفاتورة.',
          tags: ['Polymorphism', 'Overrides', 'OOP'],
          solution: `public class Main {
    static class Customer {
        String name;
        Customer(String name) { this.name = name; }
        double applyDiscount(double total) { return total; }
    }

    static class VipCustomer extends Customer {
        VipCustomer(String name) { super(name); }

        @Override
        double applyDiscount(double total) {
            return total * 0.80; // 20% VIP discount
        }
    }

    public static void main(String[] args) {
        Customer c1 = new Customer("Tareq");
        Customer c2 = new VipCustomer("Hana");
        System.out.println(c1.name + ": " + c1.applyDiscount(500));
        System.out.println(c2.name + ": " + c2.applyDiscount(500));
    }
}`
        }
      ]
    },
    {
      key: 'java-oop-abstraction',
      language: 'java',
      languageLabel: 'Java',
      title: '4. Java Abstraction, Interfaces & Patterns',
      ar: 'التجريد والواجهات وأنماط التصميم في Java',
      desc: 'الأصناف المجردة abstract، الواجهات implements، والـ Strategy و Singleton',
      icon: 'fa-diagram-project',
      questions: [
        {
          id: 'java-oop-13',
          difficulty: 'medium',
          title: '13: نمط القالب بالأصناف المجردة (Abstract Class)',
          description: 'أنشئ صنفاً مجرداً DataExporter يعرّف خطوات التصدير الثابتة ويترك تنسيق البيانات لدالة مجردة formatData().',
          tags: ['abstract', 'Template Method', 'Java'],
          solution: `public class Main {
    static abstract class DataExporter {
        public final void export(String raw) {
            String formatted = formatData(raw);
            System.out.println("Exported -> " + formatted);
        }

        protected abstract String formatData(String raw);
    }

    static class JsonExporter extends DataExporter {
        @Override
        protected String formatData(String raw) {
            return "{\\"data\\": \\"" + raw + "\\"}";
        }
    }

    public static void main(String[] args) {
        DataExporter exporter = new JsonExporter();
        exporter.export("Java OOP");
    }
}`
        },
        {
          id: 'java-oop-14',
          difficulty: 'medium',
          title: '14: تعدد الواجهات والدوال الافتراضية (Interfaces)',
          description: 'طبّق واجهتي Flyable و Swimmable في صنف Duck مع استخدام default method داخل الواجهة.',
          tags: ['interface', 'implements', 'default'],
          solution: `public class Main {
    interface Flyable {
        void fly();
        default String mode() { return "Aerial"; }
    }

    interface Swimmable {
        void swim();
    }

    static class Duck implements Flyable, Swimmable {
        @Override
        public void fly() { System.out.println("Duck is flying (" + mode() + ")"); }

        @Override
        public void swim() { System.out.println("Duck is swimming"); }
    }

    public static void main(String[] args) {
        Duck d = new Duck();
        d.fly();
        d.swim();
    }
}`
        },
        {
          id: 'java-oop-15',
          difficulty: 'hard',
          title: '15: نمط الاستراتيجية (Strategy Pattern) للفرز',
          description: 'صمّم واجهة SortStrategy وامررها إلى Sorter لتبديل خوارزمية الترتيب وقت التشغيل دون تعديل الصنف.',
          tags: ['Strategy Pattern', 'Interface', 'Design Patterns'],
          solution: `import java.util.Arrays;

public class Main {
    interface SortStrategy {
        void sort(int[] arr);
    }

    static class AscendingSort implements SortStrategy {
        public void sort(int[] arr) { Arrays.sort(arr); }
    }

    static class DescendingSort implements SortStrategy {
        public void sort(int[] arr) {
            Arrays.sort(arr);
            for (int i = 0, j = arr.length - 1; i < j; i++, j--) {
                int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
        }
    }

    static class NumberSorter {
        private SortStrategy strategy;
        NumberSorter(SortStrategy s) { this.strategy = s; }
        void setStrategy(SortStrategy s) { this.strategy = s; }
        void execute(int[] data) { strategy.sort(data); }
    }

    public static void main(String[] args) {
        int[] nums = {5, 1, 4, 2, 3};
        NumberSorter sorter = new NumberSorter(new AscendingSort());
        sorter.execute(nums);
        System.out.println("Asc: " + Arrays.toString(nums));
        sorter.setStrategy(new DescendingSort());
        sorter.execute(nums);
        System.out.println("Desc: " + Arrays.toString(nums));
    }
}`
        },
        {
          id: 'java-oop-16',
          difficulty: 'hard',
          title: '16: نمط المفرد الآمن (Thread-Safe Singleton)',
          description: 'نفّذ صنف AppRegistry بنمط Singleton باستخدام Double-Checked Locking مع باني private.',
          tags: ['Singleton', 'Design Patterns', 'volatile'],
          solution: `public class Main {
    static final class AppRegistry {
        private static volatile AppRegistry instance;
        private int activeUsers = 0;

        private AppRegistry() {}

        public static AppRegistry getInstance() {
            if (instance == null) {
                synchronized (AppRegistry.class) {
                    if (instance == null) {
                        instance = new AppRegistry();
                    }
                }
            }
            return instance;
        }

        public void registerUser() { activeUsers++; }
        public int getActiveUsers() { return activeUsers; }
    }

    public static void main(String[] args) {
        AppRegistry r1 = AppRegistry.getInstance();
        AppRegistry r2 = AppRegistry.getInstance();
        r1.registerUser();
        System.out.println("Same instance? " + (r1 == r2) + " | Users: " + r2.getActiveUsers());
    }
}`
        }
      ]
    }
  ];

  function getNormalizedOopChallenges() {
    const items = [];
    OOP_TRACKS.forEach((track) => {
      track.questions.forEach((q) => {
        items.push({
          id: q.id,
          source: 'builtin',
          sourceLabel: `تحديات ${track.languageLabel} (OOP)`,
          language: track.language,
          languages: [track.language],
          category: track.key,
          title: q.title,
          description: q.description,
          difficulty: q.difficulty,
          difficultyLabel: q.difficulty === 'easy' ? 'سهل' : q.difficulty === 'medium' ? 'متوسط' : 'صعب',
          tags: q.tags,
          url: null,
          solution: q.solution,
          updatedAt: null
        });
      });
    });
    return items;
  }

  global.OOPChallengesBank = {
    OOP_TRACKS,
    getNormalizedOopChallenges
  };
})(window);
