const programmingData = [
    // القسم 1: الأساسيات (1-15)
    {
        title: "1. Data Types & Basics",
        questions: [
            { level: "easy", platform: "Basics", q: "1: Hello World Program.", a: `#include <stdio.h>\nint main() {\n    printf("Hello World\\n");\n    return 0;\n}` },
            { level: "easy", platform: "Basics", q: "2: Sum of two numbers.", a: `#include <stdio.h>\nint main() {\n    int a, b; scanf("%d %d", &a, &b);\n    printf("Sum: %d", a+b);\n    return 0;\n}` },
            { level: "easy", platform: "Basics", q: "3: Area of Circle.", a: `#include <stdio.h>\nint main() {\n    float r; scanf("%f", &r);\n    printf("Area: %.2f", 3.14159*r*r);\n    return 0;\n}` },
            { level: "easy", platform: "Basics", q: "4: ASCII of Char.", a: `#include <stdio.h>\nint main() {\n    char c; scanf("%c", &c);\n    printf("ASCII: %d", c);\n    return 0;\n}` },
            { level: "medium", platform: "Basics", q: "5: Swap two numbers.", a: `#include <stdio.h>\nint main() {\n    int a, b, t; scanf("%d %d", &a, &b);\n    t=a; a=b; b=t; printf("%d %d", a, b);\n    return 0;\n}` },
            { level: "medium", platform: "Math", q: "6: Celsius to Fahrenheit.", a: `#include <stdio.h>\nint main() {\n    float c; scanf("%f", &c);\n    printf("%.2f", (c*9/5)+32);\n    return 0;\n}` },
            { level: "medium", platform: "Math", q: "7: Simple Interest.", a: `#include <stdio.h>\nint main() {\n    float p, r, t; scanf("%f %f %f", &p, &r, &t);\n    printf("Interest: %.2f", (p*r*t)/100);\n    return 0;\n}` },
            { level: "medium", platform: "Basics", q: "8: Size of variables.", a: `#include <stdio.h>\nint main() {\n    printf("int:%zu, float:%zu", sizeof(int), sizeof(float));\n    return 0;\n}` },
            { level: "medium", platform: "Math", q: "9: Days to Weeks/Years.", a: `#include <stdio.h>\nint main() {\n    int d; scanf("%d", &d);\n    printf("Y:%d, W:%d, D:%d", d/365, (d%365)/7, d%7);\n    return 0;\n}` },
            { level: "medium", platform: "Math", q: "10: Power x^y.", a: `#include <stdio.h>\n#include <math.h>\nint main() {\n    double x, y; scanf("%lf %lf", &x, &y);\n    printf("%.2f", pow(x, y));\n    return 0;\n}` },
            { level: "hard", platform: "Math", q: "11: Square root.", a: `#include <stdio.h>\n#include <math.h>\nint main() {\n    double n; scanf("%lf", &n);\n    printf("%.2f", sqrt(n));\n    return 0;\n}` },
            { level: "hard", platform: "Logic", q: "12: Even/Odd Bitwise.", a: `#include <stdio.h>\nint main() {\n    int n; scanf("%d", &n);\n    (n & 1) ? printf("Odd") : printf("Even");\n    return 0;\n}` },
            { level: "hard", platform: "Math", q: "13: Compound Interest.", a: `#include <stdio.h>\n#include <math.h>\nint main() {\n    double p, r, t; scanf("%lf %lf %lf", &p, &r, &t);\n    printf("CI: %.2f", p * pow((1 + r/100), t));\n    return 0;\n}` },
            { level: "hard", platform: "Math", q: "14: Triangle Third Angle.", a: `#include <stdio.h>\nint main() {\n    int a, b; scanf("%d %d", &a, &b);\n    printf("Third Angle: %d", 180-(a+b));\n    return 0;\n}` },
            { level: "hard", platform: "Logic", q: "15: Area of Equilateral Triangle.", a: `#include <stdio.h>\n#include <math.h>\nint main() {\n    float s; scanf("%f", &s);\n    printf("Area: %.2f", (sqrt(3)/4)*s*s);\n    return 0;\n}` }
        ]
    },

    // القسم 2: الجمل الشرطية (16-30)
    {
        title: "2. Selection Control",
        questions: [
            { level: "easy", platform: "Logic", q: "16: Max of two.", a: `#include <stdio.h>\nint main() {\n    int a, b; scanf("%d %d", &a, &b);\n    printf("Max: %d", (a>b)?a:b);\n    return 0;\n}` },
            { level: "easy", platform: "Logic", q: "17: Check Positive/Negative.", a: `#include <stdio.h>\nint main() {\n    int n; scanf("%d", &n);\n    if(n>0) printf("+"); else if(n<0) printf("-"); else printf("0");\n    return 0;\n}` },
            { level: "easy", platform: "Logic", q: "18: Leap Year.", a: `#include <stdio.h>\nint main() {\n    int y; scanf("%d", &y);\n    if((y%4==0 && y%100!=0) || y%400==0) printf("Leap"); else printf("No");\n    return 0;\n}` },
            { level: "medium", platform: "Logic", q: "19: Vowel or Consonant.", a: `#include <stdio.h>\nint main() {\n    char c; scanf("%c", &c);\n    if(c=='a'||c=='e'||c=='i'||c=='o'||c=='u') printf("Vowel"); else printf("Consonant");\n    return 0;\n}` },
            { level: "medium", platform: "Logic", q: "20: Uppercase or Lowercase.", a: `#include <stdio.h>\nint main() {\n    char c; scanf("%c", &c);\n    if(c>='A'&&c<='Z') printf("Upper"); else printf("Lower");\n    return 0;\n}` },
            { level: "medium", platform: "Logic", q: "21: Weekday name.", a: `#include <stdio.h>\nint main() {\n    int d; scanf("%d", &d);\n    switch(d){ case 1: printf("Monday"); break; default: printf("Invalid"); }\n    return 0;\n}` },
            { level: "medium", platform: "Logic", q: "22: Triangle Validity.", a: `#include <stdio.h>\nint main() {\n    int a,b,c; scanf("%d%d%d",&a,&b,&c);\n    if(a+b+c==180) printf("Valid"); else printf("Invalid");\n    return 0;\n}` },
            { level: "medium", platform: "Logic", q: "23: Grade System.", a: `#include <stdio.h>\nint main() {\n    int g; scanf("%d", &g);\n    if(g>=90) printf("A"); else if(g>=80) printf("B"); else printf("F");\n    return 0;\n}` },
            { level: "hard", platform: "Math", q: "24: Quadratic Roots.", a: `#include <stdio.h>\n#include <math.h>\nint main() {\n    float a,b,c,d; scanf("%f%f%f",&a,&b,&c);\n    d=(b*b)-(4*a*c);\n    if(d>=0) printf("Real Roots"); else printf("Complex Roots");\n    return 0;\n}` },
            { level: "hard", platform: "Logic", q: "25: Calculator Switch.", a: `#include <stdio.h>\nint main() {\n    char op; float a,b; scanf("%c %f %f",&op,&a,&b);\n    switch(op){ case '+': printf("%.1f", a+b); break; }\n    return 0;\n}` },
            { level: "hard", platform: "Math", q: "26: Profit or Loss.", a: `#include <stdio.h>\nint main() {\n    int cp, sp; scanf("%d %d", &cp, &sp);\n    (sp>cp) ? printf("Profit") : printf("Loss");\n    return 0;\n}` },
            { level: "hard", platform: "Logic", q: "27: Alphabet/Digit/Special.", a: `#include <stdio.h>\nint main() {\n    char c; scanf("%c", &c);\n    if((c>='a'&&c<='z')) printf("Alpha"); else if(c>='0'&&c<='9') printf("Digit"); else printf("Spec");\n    return 0;\n}` },
            { level: "hard", platform: "Logic", q: "28: Divisible by 5 and 11.", a: `#include <stdio.h>\nint main() {\n    int n; scanf("%d", &n);\n    if(n%5==0 && n%11==0) printf("Yes"); else printf("No");\n    return 0;\n}` },
            { level: "hard", platform: "Logic", q: "29: Month days count.", a: `#include <stdio.h>\nint main() {\n    int m; scanf("%d", &m);\n    if(m==2) printf("28/29"); else if(m==4||m==6||m==9||m==11) printf("30"); else printf("31");\n    return 0;\n}` },
            { level: "hard", platform: "Logic", q: "30: Max of three numbers.", a: `#include <stdio.h>\nint main() {\n    int a,b,c; scanf("%d%d%d",&a,&b,&c);\n    if(a>=b && a>=c) printf("%d",a); else if(b>=c) printf("%d",b); else printf("%d",c);\n    return 0;\n}` }
        ]
    },

    // القسم 3: الحلقات التكرارية (31-45)
    {
        title: "3. Iteration / Loops",
        questions: [
            { level: "easy", platform: "Loops", q: "31: Print 1 to N.", a: `#include <stdio.h>\nint main() {\n    int i, n; scanf("%d", &n);\n    for(i=1; i<=n; i++) printf("%d ", i);\n    return 0;\n}` },
            { level: "easy", platform: "Loops", q: "32: Print Even 1-100.", a: `#include <stdio.h>\nint main() {\n    for(int i=2; i<=100; i+=2) printf("%d ", i);\n    return 0;\n}` },
            { level: "easy", platform: "Loops", q: "33: Multiplication Table.", a: `#include <stdio.h>\nint main() {\n    int n; scanf("%d", &n);\n    for(int i=1; i<=10; i++) printf("%d x %d = %d\\n", n, i, n*i);\n    return 0;\n}` },
            { level: "medium", platform: "Loops", q: "34: Factorial of N.", a: `#include <stdio.h>\nint main() {\n    int i, n, f=1; scanf("%d", &n);\n    for(i=1; i<=n; i++) f*=i;\n    printf("Fact: %d", f);\n    return 0;\n}` },
            { level: "medium", platform: "Loops", q: "35: Reverse a Number.", a: `#include <stdio.h>\nint main() {\n    int n, rev=0; scanf("%d", &n);\n    while(n!=0){ rev=rev*10+n%10; n/=10; }\n    printf("Rev: %d", rev);\n    return 0;\n}` },
            { level: "medium", platform: "Loops", q: "36: Sum of Digits.", a: `#include <stdio.h>\nint main() {\n    int n, sum=0; scanf("%d", &n);\n    while(n!=0){ sum+=n%10; n/=10; }\n    printf("Sum: %d", sum);\n    return 0;\n}` },
            { level: "medium", platform: "Loops", q: "37: Fibonacci Series.", a: `#include <stdio.h>\nint main() {\n    int n, a=0, b=1, c, i; scanf("%d", &n);\n    for(i=1; i<=n; i++){ printf("%d ", a); c=a+b; a=b; b=c; }\n    return 0;\n}` },
            { level: "medium", platform: "Loops", q: "38: Prime Number Check.", a: `#include <stdio.h>\nint main() {\n    int n, i, p=1; scanf("%d", &n);\n    for(i=2; i<=n/2; i++) if(n%i==0) p=0;\n    (p && n>1) ? printf("Prime") : printf("No");\n    return 0;\n}` },
            { level: "hard", platform: "Loops", q: "39: Armstrong Number.", a: `#include <stdio.h>\nint main() {\n    int n, r, s=0, t; scanf("%d", &n); t=n;\n    while(n>0){ r=n%10; s+=r*r*r; n/=10; }\n    (s==t) ? printf("Yes") : printf("No");\n    return 0;\n}` },
            { level: "hard", platform: "Loops", q: "40: Palindrome Number.", a: `#include <stdio.h>\nint main() {\n    int n, r, s=0, t; scanf("%d", &n); t=n;\n    while(n>0){ s=s*10+n%10; n/=10; }\n    (s==t) ? printf("Yes") : printf("No");\n    return 0;\n}` },
            { level: "hard", platform: "Loops", q: "41: GCD of two numbers.", a: `#include <stdio.h>\nint main() {\n    int a, b; scanf("%d %d", &a, &b);\n    while(a!=b){ if(a>b) a-=b; else b-=a; }\n    printf("GCD: %d", a);\n    return 0;\n}` },
            { level: "hard", platform: "Loops", q: "42: LCM of two numbers.", a: `#include <stdio.h>\nint main() {\n    int a,b,max; scanf("%d%d",&a,&b);\n    max=(a>b)?a:b;\n    while(1){ if(max%a==0 && max%b==0){ printf("LCM: %d",max); break; } max++; }\n    return 0;\n}` },
            { level: "hard", platform: "Loops", q: "43: Power using loops.", a: `#include <stdio.h>\nint main() {\n    int b, e, p=1; scanf("%d %d", &b, &e);\n    for(int i=1; i<=e; i++) p*=b;\n    printf("Res: %d", p);\n    return 0;\n}` },
            { level: "hard", platform: "Loops", q: "44: Perfect Number.", a: `#include <stdio.h>\nint main() {\n    int n, s=0; scanf("%d", &n);\n    for(int i=1; i<n; i++) if(n%i==0) s+=i;\n    (s==n) ? printf("Yes") : printf("No");\n    return 0;\n}` },
            { level: "hard", platform: "Loops", q: "45: Binary to Decimal.", a: `#include <stdio.h>\n#include <math.h>\nint main() {\n    int b, d=0, i=0; scanf("%d", &b);\n    while(b!=0){ d+=(b%10)*pow(2,i); b/=10; i++; }\n    printf("Dec: %d", d);\n    return 0;\n}` }
        ]
    },

    // القسم 4: الدوال (46-60)
    {
        title: "4. Functions & Recursion",
        questions: [
            { level: "easy", platform: "Func", q: "46: Function for Square.", a: `#include <stdio.h>\nint sq(int n){ return n*n; }\nint main(){\n    int n; scanf("%d", &n); printf("%d", sq(n));\n    return 0;\n}` },
            { level: "easy", platform: "Func", q: "47: Func for Max of two.", a: `#include <stdio.h>\nint max(int a, int b){ return (a>b)?a:b; }\nint main(){\n    printf("%d", max(10, 20));\n    return 0;\n}` },
            { level: "medium", platform: "Func", q: "48: Check Even Func.", a: `#include <stdio.h>\nint isEven(int n){ return n%2==0; }\nint main(){\n    if(isEven(4)) printf("Even");\n    return 0;\n}` },
            { level: "medium", platform: "Func", q: "49: Factorial Recursion.", a: `#include <stdio.h>\nint fact(int n){ if(n==0) return 1; return n*fact(n-1); }\nint main(){\n    printf("%d", fact(5));\n    return 0;\n}` },
            { level: "medium", platform: "Func", q: "50: Fibonacci Recursion.", a: `#include <stdio.h>\nint fib(int n){ if(n<=1) return n; return fib(n-1)+fib(n-2); }\nint main(){\n    printf("%d", fib(6));\n    return 0;\n}` },
            { level: "medium", platform: "Func", q: "51: GCD Recursion.", a: `#include <stdio.h>\nint gcd(int a, int b){ if(b==0) return a; return gcd(b, a%b); }\nint main(){\n    printf("%d", gcd(12, 18));\n    return 0;\n}` },
            { level: "medium", platform: "Func", q: "52: Sum of N Recursion.", a: `#include <stdio.h>\nint sum(int n){ if(n==0) return 0; return n+sum(n-1); }\nint main(){\n    printf("%d", sum(10));\n    return 0;\n}` },
            { level: "medium", platform: "Func", q: "53: Area of Circle Func.", a: `#include <stdio.h>\nfloat area(float r){ return 3.14*r*r; }\nint main(){\n    printf("%.2f", area(5));\n    return 0;\n}` },
            { level: "hard", platform: "Func", q: "54: Power Recursion.", a: `#include <stdio.h>\nint p(int b, int e){ if(e==0) return 1; return b*p(b, e-1); }\nint main(){\n    printf("%d", p(2, 3));\n    return 0;\n}` },
            { level: "hard", platform: "Func", q: "55: Prime in Range Func.", a: `#include <stdio.h>\nint isp(int n){ for(int i=2;i<=n/2;i++) if(n%i==0) return 0; return 1; }\nint main(){\n    for(int i=2;i<=20;i++) if(isp(i)) printf("%d ", i);\n    return 0;\n}` },
            { level: "hard", platform: "Func", q: "56: Reverse String Recursion.", a: `#include <stdio.h>\nvoid rev(){ char c; scanf("%c", &c); if(c!='\\n'){ rev(); printf("%c", c); } }\nint main(){\n    rev(); return 0;\n}` },
            { level: "hard", platform: "Func", q: "57: Sum of Digits Recursion.", a: `#include <stdio.h>\nint sd(int n){ if(n==0) return 0; return n%10 + sd(n/10); }\nint main(){\n    printf("%d", sd(123)); return 0;\n}` },
            { level: "hard", platform: "Func", q: "58: Decimal to Binary Func.", a: `#include <stdio.h>\nvoid bin(int n){ if(n>1) bin(n/2); printf("%d", n%2); }\nint main(){\n    bin(10); return 0;\n}` },
            { level: "hard", platform: "Func", q: "59: Perfect Numbers Range.", a: `#include <stdio.h>\nint isPerf(int n){ int s=0; for(int i=1;i<n;i++) if(n%i==0) s+=i; return s==n; }\nint main(){\n    for(int i=1;i<=100;i++) if(isPerf(i)) printf("%d ", i);\n    return 0;\n}` },
            { level: "hard", platform: "Func", q: "60: Swap by Reference.", a: `#include <stdio.h>\nvoid swap(int *a, int *b){ int t=*a; *a=*b; *b=t; }\nint main(){\n    int x=5, y=10; swap(&x, &y); printf("%d %d", x, y); return 0;\n}` }
        ]
    },
// القسم 5: المصفوفات (61-75)
    {
        title: "5. Arrays (1D & 2D)",
        questions: [
            { level: "easy", platform: "Arrays", q: "61: Sum of Array Elements.", a: `#include <stdio.h>\nint main() {\n    int a[5]={1,2,3,4,5}, s=0;\n    for(int i=0; i<5; i++) s+=a[i];\n    printf("Sum: %d", s);\n    return 0;\n}` },
            { level: "easy", platform: "Arrays", q: "62: Max Element in Array.", a: `#include <stdio.h>\nint main() {\n    int a[5]={10, 50, 20, 40, 30}, m=a[0];\n    for(int i=1; i<5; i++) if(a[i]>m) m=a[i];\n    printf("Max: %d", m);\n    return 0;\n}` },
            { level: "medium", platform: "Arrays", q: "63: Reverse an Array.", a: `#include <stdio.h>\nint main() {\n    int a[5]={1,2,3,4,5};\n    for(int i=4; i>=0; i--) printf("%d ", a[i]);\n    return 0;\n}` },
            { level: "medium", platform: "Arrays", q: "64: Linear Search.", a: `#include <stdio.h>\nint main() {\n    int a[5]={10,20,30,40,50}, k=30, f=-1;\n    for(int i=0; i<5; i++) if(a[i]==k) f=i;\n    printf("Found at: %d", f);\n    return 0;\n}` },
            { level: "medium", platform: "Arrays", q: "65: Count Even/Odd in Array.", a: `#include <stdio.h>\nint main() {\n    int a[5]={1,2,3,4,5}, e=0, o=0;\n    for(int i=0; i<5; i++) (a[i]%2==0)?e++:o++;\n    printf("Even:%d, Odd:%d", e, o);\n    return 0;\n}` },
            { level: "medium", platform: "Arrays", q: "66: Matrix Addition (2D).", a: `#include <stdio.h>\nint main() {\n    int a[2][2]={1,2,3,4}, b[2][2]={5,6,7,8}, c[2][2];\n    for(int i=0; i<2; i++){\n        for(int j=0; j<2; j++){\n            c[i][j]=a[i][j]+b[i][j];\n            printf("%d ", c[i][j]);\n        } printf("\\n");\n    }\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "67: Matrix Multiplication.", a: `#include <stdio.h>\nint main() {\n    int a[2][2]={1,2,3,4}, b[2][2]={1,0,0,1}, c[2][2]={0};\n    for(int i=0; i<2; i++)\n        for(int j=0; j<2; j++)\n            for(int k=0; k<2; k++) c[i][j]+=a[i][k]*b[k][j];\n    for(int i=0; i<2; i++){ for(int j=0; j<2; j++) printf("%d ", c[i][j]); printf("\\n"); }\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "68: Transpose of Matrix.", a: `#include <stdio.h>\nint main() {\n    int a[2][2]={1,2,3,4}, t[2][2];\n    for(int i=0; i<2; i++) for(int j=0; j<2; j++) t[j][i]=a[i][j];\n    for(int i=0; i<2; i++){ for(int j=0; j<2; j++) printf("%d ", t[i][j]); printf("\\n"); }\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "69: Second Largest Element.", a: `#include <stdio.h>\nint main() {\n    int a[5]={10,20,50,40,30}, m1=0, m2=0;\n    for(int i=0; i<5; i++){\n        if(a[i]>m1){ m2=m1; m1=a[i]; } else if(a[i]>m2 && a[i]<m1) m2=a[i];\n    }\n    printf("Second Max: %d", m2);\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "70: Delete Duplicate Elements.", a: `#include <stdio.h>\nint main() {\n    int a[6]={1,2,2,3,4,4}, n=6;\n    for(int i=0; i<n; i++)\n        for(int j=i+1; j<n; j++)\n            if(a[i]==a[j]){ for(int k=j; k<n-1; k++) a[k]=a[k+1]; n--; j--; }\n    for(int i=0; i<n; i++) printf("%d ", a[i]);\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "71: Insert Element in Array.", a: `#include <stdio.h>\nint main() {\n    int a[10]={1,2,4,5}, n=4, pos=2, x=3;\n    for(int i=n; i>pos; i--) a[i]=a[i-1]; a[pos]=x; n++;\n    for(int i=0; i<n; i++) printf("%d ", a[i]);\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "72: Diagonal Sum of Matrix.", a: `#include <stdio.h>\nint main() {\n    int a[3][3]={1,0,0,0,1,0,0,0,1}, s=0;\n    for(int i=0; i<3; i++) s+=a[i][i];\n    printf("Diagonal Sum: %d", s);\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "73: Check Symmetric Matrix.", a: `#include <stdio.h>\nint main() {\n    int a[2][2]={1,2,2,1}, f=1;\n    for(int i=0; i<2; i++) for(int j=0; j<2; j++) if(a[i][j]!=a[j][i]) f=0;\n    (f)?printf("Symmetric"):printf("No");\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "74: Array Left Rotation.", a: `#include <stdio.h>\nint main() {\n    int a[5]={1,2,3,4,5}, t=a[0];\n    for(int i=0; i<4; i++) a[i]=a[i+1]; a[4]=t;\n    for(int i=0; i<5; i++) printf("%d ", a[i]);\n    return 0;\n}` },
            { level: "hard", platform: "Arrays", q: "75: Merge Two Arrays.", a: `#include <stdio.h>\nint main() {\n    int a[2]={1,3}, b[2]={2,4}, c[4], i;\n    for(i=0; i<2; i++) c[i]=a[i];\n    for(i=0; i<2; i++) c[i+2]=b[i];\n    for(i=0; i<4; i++) printf("%d ", c[i]);\n    return 0;\n}` }
        ]
    },

    // القسم 6: النصوص (76-90)
    {
        title: "6. C Strings",
        questions: [
            { level: "easy", platform: "Strings", q: "76: Length of String.", a: `#include <stdio.h>\nint main() {\n    char s[]="Hello"; int l=0; while(s[l]!='\\0') l++;\n    printf("Len: %d", l);\n    return 0;\n}` },
            { level: "easy", platform: "Strings", q: "77: Copy String.", a: `#include <stdio.h>\nint main() {\n    char s1[]="Code", s2[10]; int i=0;\n    while(s1[i]!='\\0'){ s2[i]=s1[i]; i++; } s2[i]='\\0';\n    printf("%s", s2);\n    return 0;\n}` },
            { level: "medium", platform: "Strings", q: "78: Reverse String.", a: `#include <stdio.h>\n#include <string.h>\nint main() {\n    char s[]="CProg"; int n=strlen(s);\n    for(int i=0, j=n-1; i<j; i++, j--){ char t=s[i]; s[i]=s[j]; s[j]=t; }\n    printf("%s", s);\n    return 0;\n}` },
            { level: "medium", platform: "Strings", q: "79: Compare two Strings.", a: `#include <stdio.h>\nint main() {\n    char s1[]="abc", s2[]="abc"; int i=0, f=1;\n    while(s1[i]!='\\0' || s2[i]!='\\0'){\n        if(s1[i]!=s2[i]){ f=0; break; } i++;\n    }\n    (f)?printf("Equal"):printf("No");\n    return 0;\n}` },
            { level: "medium", platform: "Strings", q: "80: Check Palindrome String.", a: `#include <stdio.h>\n#include <string.h>\nint main() {\n    char s[]="radar"; int i=0, j=strlen(s)-1, f=1;\n    while(i<j) if(s[i++]!=s[j--]) f=0;\n    (f)?printf("Palindrome"):printf("No");\n    return 0;\n}` },
            { level: "hard", platform: "Strings", q: "81: Count Vowels & Consonants.", a: `#include <stdio.h>\nint main() {\n    char s[]="education"; int v=0, c=0;\n    for(int i=0; s[i]!='\\0'; i++){\n        if(s[i]=='a'||s[i]=='e'||s[i]=='i'||s[i]=='o'||s[i]=='u') v++; else c++;\n    }\n    printf("V:%d, C:%d", v, c);\n    return 0;\n}` },
            { level: "hard", platform: "Strings", q: "82: Count Words in String.", a: `#include <stdio.h>\nint main() {\n    char s[]="Hello C Programming"; int w=1;\n    for(int i=0; s[i]!='\\0'; i++) if(s[i]==' ') w++;\n    printf("Words: %d", w);\n    return 0;\n}` },
            { level: "hard", platform: "Strings", q: "83: Lowercase to Uppercase.", a: `#include <stdio.h>\nint main() {\n    char s[]="hello";\n    for(int i=0; s[i]!='\\0'; i++) s[i]-=32;\n    printf("%s", s);\n    return 0;\n}` },
            { level: "hard", platform: "Strings", q: "84: Concatenate Strings.", a: `#include <stdio.h>\nint main() {\n    char s1[20]="Hi ", s2[]="User"; int i=0, j=0;\n    while(s1[i]!='\\0') i++;\n    while(s2[j]!='\\0') s1[i++]=s2[j++];\n    s1[i]='\\0'; printf("%s", s1);\n    return 0;\n}` },
            { level: "hard", platform: "Strings", q: "85: Remove Spaces.", a: `#include <stdio.h>\nint main() {\n    char s[]="A B C", r[10]; int j=0;\n    for(int i=0; s[i]!='\\0'; i++) if(s[i]!=' ') r[j++]=s[i];\n    r[j]='\\0'; printf("%s", r);\n    return 0;\n}` }
        ]
    },

    // القسم 7: المؤشرات والتركيبات (91-105)
    {
        title: "7. Pointers & Structures",
        questions: [
            { level: "easy", platform: "Pointers", q: "91: Add two numbers using Pointers.", a: `#include <stdio.h>\nint main() {\n    int a=10, b=20, *p1=&a, *p2=&b;\n    printf("Sum: %d", *p1+*p2);\n    return 0;\n}` },
            { level: "easy", platform: "Struct", q: "92: Student Structure.", a: `#include <stdio.h>\nstruct Student { char name[20]; int age; };\nint main() {\n    struct Student s = {"Ali", 20};\n    printf("%s is %d", s.name, s.age);\n    return 0;\n}` },
            { level: "medium", platform: "Pointers", q: "93: Swap by Reference (Pointers).", a: `#include <stdio.h>\nvoid swap(int *x, int *y){ int t=*x; *x=*y; *y=t; }\nint main() {\n    int a=5, b=10; swap(&a, &b);\n    printf("%d %d", a, b);\n    return 0;\n}` },
            { level: "medium", platform: "Pointers", q: "94: Pointer to Array.", a: `#include <stdio.h>\nint main() {\n    int a[3]={1,2,3}, *p=a;\n    for(int i=0; i<3; i++) printf("%d ", *(p+i));\n    return 0;\n}` },
            { level: "hard", platform: "Dynamic", q: "95: Malloc Example.", a: `#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *p = (int*)malloc(sizeof(int));\n    *p = 100; printf("%d", *p); free(p);\n    return 0;\n}` }
        ]
    },

    // القسم 8: البحث والترتيب (106-120)
    {
        title: "8. Sorting & Searching",
        questions: [
            { level: "easy", platform: "Sort", q: "106: Bubble Sort.", a: `#include <stdio.h>\nint main() {\n    int a[5]={5,3,1,4,2}, n=5;\n    for(int i=0; i<n-1; i++)\n        for(int j=0; j<n-i-1; j++)\n            if(a[j]>a[j+1]){ int t=a[j]; a[j]=a[j+1]; a[j+1]=t; }\n    for(int i=0; i<n; i++) printf("%d ", a[i]);\n    return 0;\n}` },
            { level: "medium", platform: "Search", q: "107: Binary Search.", a: `#include <stdio.h>\nint main() {\n    int a[5]={1,2,3,4,5}, k=4, l=0, r=4, m, f=-1;\n    while(l<=r){\n        m=(l+r)/2; if(a[m]==k){ f=m; break; } if(a[m]<k) l=m+1; else r=m-1;\n    }\n    printf("Index: %d", f);\n    return 0;\n}` },
            { level: "hard", platform: "Sort", q: "108: Selection Sort.", a: `#include <stdio.h>\nint main() {\n    int a[5]={5,2,9,1,5}, n=5;\n    for(int i=0; i<n-1; i++){\n        int min=i;\n        for(int j=i+1; j<n; j++) if(a[j]<a[min]) min=j;\n        int t=a[min]; a[min]=a[i]; a[i]=t;\n    }\n    for(int i=0; i<n; i++) printf("%d ", a[i]);\n    return 0;\n}` }
        ]
    }
];
/* --- محرك تشغيل المنصة (Core Logic) --- */

// 1. دالة عرض أسئلة القسم المحدد
function renderSection(sectionIndex) {
    const container = document.getElementById('section-content');
    const data = programmingData[sectionIndex];

    if (!container) return; // التأكد من وجود الحاوية في الصفحة

    if (!data) {
        container.innerHTML = "<div class='error'>البيانات غير متوفرة لهذا القسم حالياً.</div>";
        return;
    }

    container.innerHTML = ""; // مسح رسالة التحميل

    data.questions.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'question-card animate__animated animate__fadeInUp';
        
        // بناء هيكل السؤال والحل
        card.innerHTML = `
            <div class="q-header">
                <span class="q-number">التحدي رقم ${idx + 1}</span>
                <span class="badge ${item.level}">${item.level.toUpperCase()}</span>
            </div>
            <div class="q-text">
                <strong>المطلوب:</strong><br>
                ${item.q.replace(/\n/g, '<br>')}
            </div>
            <button class="show-ans-btn" onclick="toggleAnswer(this)">عرض الحل النموذجي</button>
            
            <div class="answer-wrapper" style="display: none;">
                <div class="code-toolbar">
                    <span>C Programming Language</span>
                    <button class="copy-btn" onclick="copyCode(this)">
                        <i class="fas fa-copy"></i> نسخ الكود
                    </button>
                </div>
                <pre><code class="c-code">${escapeHTML(item.a)}</code></pre>
            </div>
        `;
        container.appendChild(card);
    });
}

// 2. دالة إظهار وإخفاء الحل
function toggleAnswer(btn) {
    const wrapper = btn.nextElementSibling;
    if (wrapper.style.display === "none") {
        wrapper.style.display = "block";
        btn.innerText = "إخفاء الحل";
        btn.style.backgroundColor = "#6c757d"; // تغيير اللون عند الفتح
    } else {
        wrapper.style.display = "none";
        btn.innerText = "عرض الحل النموذجي";
        btn.style.backgroundColor = "var(--primary-color)";
    }
}

// 3. دالة نسخ الكود إلى الحافظة
function copyCode(btn) {
    const codeArea = btn.closest('.answer-wrapper').querySelector('code');
    const textToCopy = codeArea.innerText;

    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> تم النسخ!';
        btn.style.backgroundColor = "#28a745";
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = "#444";
        }, 2000);
    }).catch(err => {
        console.error('فشل النسخ: ', err);
    });
}
// دالة عرض الأقسام في الصفحة الرئيسية
function renderMainMenu() {
    const mainContainer = document.getElementById('main-content');
    if (!mainContainer) return;

    // أيقونات توضيحية لكل قسم
    const icons = ['fa-code', 'fa-split', 'fa-redo', 'fa-layer-group', 'fa-table', 'fa-quote-right', 'fa-link', 'fa-magnifying-glass'];

    mainContainer.innerHTML = "";
    programmingData.forEach((section, index) => {
        const card = document.createElement('div');
        card.className = 'section-card animate__animated animate__zoomIn';
        card.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 15px; color: var(--primary-glow);">
                <i class="fas ${icons[index]}"></i>
            </div>
            <h3>${section.title}</h3>
            <p style="color: #94a3b8; font-size: 0.9rem;">إجمالي ${section.questions.length} تمارين نموذجية</p>
            <a href="section${index + 1}.html" class="start-btn">دخول المسار</a>
        `;
        mainContainer.appendChild(card);
    });
}

// 4. دالة حماية النصوص (تحويل رموز HTML لتظهر كأكواد)
function escapeHTML(str) {
    return str.replace(/[&<>"']/g, function(m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[m];
    });
}

/* --- تشغيل الصفحة الرئيسية تلقائياً --- */
if (document.getElementById('main-content')) {
    window.addEventListener('DOMContentLoaded', renderMainMenu);
}
function toggleTheme() {
    const body = document.documentElement; // استهداف html لسهولة تغيير data-theme
    const icon = document.getElementById('theme-icon');
    
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    }
}

// التأكد من حفظ تفضيل المستخدم عند إعادة تحميل الصفحة
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('theme-icon').className = 'fas fa-sun';
    }
});