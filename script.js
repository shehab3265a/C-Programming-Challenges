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

const TRACK_KEYS = [
    'basics',
    'conditions',
    'loops',
    'functions',
    'arrays',
    'strings',
    'pointers',
    'algorithms'
];

const TRACK_INFO = [
    { key: 'basics', ar: 'الأساسيات وأنواع البيانات', desc: 'المتغيرات، الإدخال والإخراج، والعمليات الحسابية الأساسية' },
    { key: 'conditions', ar: 'الجمل الشرطية والتحكم', desc: 'بناء القرارات المنطقية عبر if و else و switch-case' },
    { key: 'loops', ar: 'الحلقات التكرارية', desc: 'التكرار عبر for و while ومعالجة الأرقام والسلاسل العددية' },
    { key: 'functions', ar: 'الدوال والاستدعاء الذاتي', desc: 'تنظيم الشيفرة في دوال والحلول بالـ Recursion' },
    { key: 'arrays', ar: 'المصفوفات أحادية وثنائية البعد', desc: 'التعامل مع المصفوفات والمصفوفات الثنائية والبحث الخطي' },
    { key: 'strings', ar: 'السلاسل النصية في C', desc: 'التعامل مع المحارف والمصفوفات النصية ودوال string.h' },
    { key: 'pointers', ar: 'المؤشرات والتركيبات والذاكرة', desc: 'عناوين الذاكرة، malloc/free، وتصميم التراكيب Structs' },
    { key: 'algorithms', ar: 'الخوارزميات والبحث والترتيب', desc: 'خوارزميات الفرز والبحث الثنائي ومسائل التفكير المنطقي' }
];

const TRACK_ICONS = ['fa-code', 'fa-code-branch', 'fa-redo', 'fa-layer-group', 'fa-table', 'fa-quote-right', 'fa-link', 'fa-magnifying-glass'];

const state = {
    allChallenges: [],
    sourcesStatus: {},
    lastUpdated: null,
    trackLangFilter: 'all',
    sourceFilter: 'all',
    languageFilter: 'all',
    categoryFilter: 'all',
    difficultyFilter: 'all',
    searchQuery: '',
    visibleLimit: 24,
    solvedIds: new Set(),
    bookmarkedIds: new Set(),
    sectionIndex: null
};

function escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, function (m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[m];
    });
}

/* --- محرك تمييز الأكواد الآمن بنمط VS Code Dark+ --- */
const CTRL_KEYWORDS = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
    'continue', 'return', 'try', 'catch', 'finally', 'throw', 'throws', 'using', 'import', 'package', 'namespace'
]);

const DECL_KEYWORDS = new Set([
    'public', 'private', 'protected', 'internal', 'static', 'final', 'readonly', 'const',
    'virtual', 'override', 'abstract', 'sealed', 'interface', 'class', 'struct', 'enum',
    'record', 'extends', 'implements', 'new', 'this', 'base', 'super', 'get', 'set',
    'init', 'with', 'sizeof', 'volatile', 'synchronized', 'null', 'true', 'false', 'in', 'is', 'as'
]);

const TYPE_KEYWORDS = new Set([
    'void', 'int', 'long', 'short', 'byte', 'float', 'double', 'decimal', 'char', 'bool',
    'boolean', 'string', 'String', 'var', 'size_t', 'FILE', 'Object', 'List', 'ArrayList',
    'Collections', 'Console', 'System', 'Math', 'Arrays', 'Objects', 'ArgumentException',
    'ArgumentOutOfRangeException', 'IndexOutOfRangeException', 'IllegalArgumentException'
]);

function highlightLineTokens(line) {
    let out = '';
    let i = 0;
    const len = line.length;

    while (i < len) {
        const ch = line[i];

        // Single-line comment
        if (ch === '/' && line[i + 1] === '/') {
            out += `<span class="tok-cmt">${escapeHTML(line.slice(i))}</span>`;
            break;
        }

        // Preprocessor directive (#include, #define)
        if (ch === '#' && line.slice(0, i).trim() === '') {
            const spaceIdx = line.indexOf(' ', i);
            if (spaceIdx === -1) {
                out += `<span class="tok-prep">${escapeHTML(line.slice(i))}</span>`;
                break;
            }
            out += `<span class="tok-prep">${escapeHTML(line.slice(i, spaceIdx))}</span>`;
            i = spaceIdx;
            continue;
        }

        // Angle-bracket header in #include <stdio.h>
        if (ch === '<' && line.trimStart().startsWith('#include')) {
            const end = line.indexOf('>', i + 1);
            if (end !== -1) {
                out += `<span class="tok-str">${escapeHTML(line.slice(i, end + 1))}</span>`;
                i = end + 1;
                continue;
            }
        }

        // Annotation / Attribute (@Override)
        if (ch === '@' && /[A-Za-z_]/.test(line[i + 1] || '')) {
            let j = i + 1;
            while (j < len && /[A-Za-z0-9_]/.test(line[j])) j++;
            out += `<span class="tok-attr">${escapeHTML(line.slice(i, j))}</span>`;
            i = j;
            continue;
        }

        // String or char literal
        if (ch === '"' || ch === "'") {
            const quote = ch;
            let j = i + 1;
            while (j < len) {
                if (line[j] === '\\' && j + 1 < len) {
                    j += 2;
                    continue;
                }
                if (line[j] === quote) {
                    j++;
                    break;
                }
                j++;
            }
            out += `<span class="tok-str">${escapeHTML(line.slice(i, j))}</span>`;
            i = j;
            continue;
        }

        // Numbers
        if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
            let j = i;
            while (j < len && /[0-9.xXa-fA-FmMfFlL]/.test(line[j])) j++;
            out += `<span class="tok-num">${escapeHTML(line.slice(i, j))}</span>`;
            i = j;
            continue;
        }

        // Identifiers / Keywords / Types / Functions
        if (/[A-Za-z_]/.test(ch)) {
            let j = i + 1;
            while (j < len && /[A-Za-z0-9_]/.test(line[j])) j++;
            const word = line.slice(i, j);
            let look = j;
            while (look < len && line[look] === ' ') look++;
            const isCall = line[look] === '(';

            if (CTRL_KEYWORDS.has(word)) {
                out += `<span class="tok-ctrl">${escapeHTML(word)}</span>`;
            } else if (DECL_KEYWORDS.has(word)) {
                out += `<span class="tok-kw">${escapeHTML(word)}</span>`;
            } else if (TYPE_KEYWORDS.has(word)) {
                out += `<span class="tok-type">${escapeHTML(word)}</span>`;
            } else if (isCall) {
                out += `<span class="tok-fn">${escapeHTML(word)}</span>`;
            } else {
                out += escapeHTML(word);
            }
            i = j;
            continue;
        }

        out += escapeHTML(ch);
        i++;
    }

    return out || ' ';
}

function buildVsCodeEditorHtml(code, langKey, options = {}) {
    const raw = String(code || '').replace(/\r\n/g, '\n');
    const lines = raw.split('\n');
    const visible = Boolean(options.visible);
    const customLabel = options.customLabel || null;
    const meta = langKey === 'csharp'
        ? { file: 'Program.cs', ext: 'C#', extClass: 'cs', langName: 'C# (.NET)' }
        : langKey === 'java'
            ? { file: 'Main.java', ext: 'JAVA', extClass: 'java', langName: 'Java' }
            : { file: 'main.c', ext: 'C', extClass: 'c', langName: 'C (ISO C11)' };

    const linesHtml = lines.map((line, idx) => (
        `<div class="vscode-line"><span class="vscode-ln">${idx + 1}</span><span class="vscode-lc">${highlightLineTokens(line)}</span></div>`
    )).join('');

    return `
        <div class="answer-wrapper" style="display: ${visible ? 'block' : 'none'};">
            <div class="vscode-header">
                <div class="vscode-tab">
                    <span class="vscode-file-ext ${meta.extClass}">${meta.ext}</span>
                    <span>${meta.file}</span>
                </div>
                <div class="vscode-actions">
                    <span class="vscode-lang-label">${escapeHTML(customLabel || meta.langName)}</span>
                    <button type="button" class="copy-btn">
                        <i class="fas fa-copy"></i> نسخ الكود
                    </button>
                </div>
            </div>
            <div class="vscode-body">
                <div class="vscode-code-table">${linesHtml}</div>
            </div>
            <div class="vscode-statusbar">
                <span>Ln ${lines.length}, Col 1</span>
                <span>UTF-8 · LF · Spaces: 4 · ${meta.langName}</span>
            </div>
        </div>
    `;
}

function getApi() {
    if (window.ChallengeHubAPI) return window.ChallengeHubAPI;
    return {
        TRACK_KEYS,
        safeHttpsUrl: (raw) => {
            try {
                const u = new URL(String(raw || ''));
                return u.protocol === 'https:' ? u.toString() : null;
            } catch {
                return null;
            }
        },
        normalizeBuiltinSections: (sections) => {
            const list = [];
            sections.forEach((sec, secIdx) => {
                const cat = TRACK_KEYS[secIdx] || 'basics';
                (sec.questions || []).forEach((q, qIdx) => {
                    list.push({
                        id: `builtin-${secIdx + 1}-${qIdx + 1}`,
                        source: 'builtin',
                        sourceLabel: 'تحديات C الأساسية',
                        language: 'c',
                        languages: ['c'],
                        category: cat,
                        title: q.q,
                        description: `تمرين تطبيقي في ${sec.title} مع الحل النموذجي بلغة C.`,
                        difficulty: q.level,
                        difficultyLabel: q.level === 'easy' ? 'سهل' : q.level === 'medium' ? 'متوسط' : 'صعب',
                        tags: [q.platform || 'C'],
                        url: null,
                        solution: q.a,
                        sectionIndex: secIdx
                    });
                });
            });
            return list;
        },
        fetchLiveChallenges: async ({ force = false } = {}) => {
            const res = await fetch(force ? '/api/challenges?refresh=1' : '/api/challenges');
            if (!res.ok) return { items: [], sourcesStatus: {}, lastUpdated: null };
            return res.json();
        },
        fetchChallengeDetail: async (id) => {
            const res = await fetch(`/api/challenge-detail?id=${encodeURIComponent(id)}`);
            const data = await res.json();
            if (!res.ok || !data.detail) throw new Error(data.error || 'تعذر جلب تفاصيل السؤال');
            return data.detail;
        },
        getCustomKatas: () => [],
        getSolvedIds: () => new Set(),
        toggleSolvedId: (id) => {
            if (state.solvedIds.has(id)) state.solvedIds.delete(id);
            else state.solvedIds.add(id);
            return state.solvedIds;
        },
        getBookmarkedIds: () => new Set(),
        toggleBookmarkedId: (id) => {
            if (state.bookmarkedIds.has(id)) state.bookmarkedIds.delete(id);
            else state.bookmarkedIds.add(id);
            return state.bookmarkedIds;
        }
    };
}

function getOopTracks() {
    return window.OOPChallengesBank ? window.OOPChallengesBank.OOP_TRACKS : [];
}

function getOopItems() {
    return window.OOPChallengesBank ? window.OOPChallengesBank.getNormalizedOopChallenges() : [];
}

function formatDifficultyAr(diff) {
    if (diff === 'easy') return 'سهل';
    if (diff === 'medium') return 'متوسط';
    return 'صعب';
}

function formatLanguageLabel(item) {
    if (Array.isArray(item.languages) && item.languages.length > 1) {
        return item.languages.map((l) => (l === 'csharp' ? 'C#' : l === 'java' ? 'Java' : 'C')).join(' / ');
    }
    const l = item.language || 'c';
    if (l === 'csharp') return 'C#';
    if (l === 'java') return 'Java';
    if (l === 'multi') return 'C / C# / Java';
    return 'C';
}

function getTrackLabel(categoryKey) {
    const idx = TRACK_KEYS.indexOf(categoryKey);
    if (idx >= 0) return TRACK_INFO[idx].ar;
    const oopTrack = getOopTracks().find((t) => t.key === categoryKey);
    return oopTrack ? oopTrack.ar : 'تحدي برمجي';
}

function renderOriginalStatementBlocks(blocks) {
    if (!Array.isArray(blocks) || blocks.length === 0) {
        return '<p>لا يوجد نص تفصيلي متاح، يمكنك فتح التحدي من زر الموقع الأصلي.</p>';
    }
    let html = '';
    let inList = false;

    const closeList = () => {
        if (inList) {
            html += '</ul>';
            inList = false;
        }
    };

    for (const block of blocks) {
        if (block.type === 'li') {
            if (!inList) {
                html += '<ul>';
                inList = true;
            }
            html += `<li>${escapeHTML(block.text)}</li>`;
        } else {
            closeList();
            if (block.type === 'heading') {
                html += `<h4>${escapeHTML(block.text)}</h4>`;
            } else if (block.type === 'code') {
                html += `<pre class="original-inline-pre">${escapeHTML(block.text)}</pre>`;
            } else {
                html += `<p>${escapeHTML(block.text)}</p>`;
            }
        }
    }
    closeList();
    return html;
}

function createChallengeCard(item) {
    const api = getApi();
    const isSolved = state.solvedIds.has(item.id);
    const isBookmarked = state.bookmarkedIds.has(item.id);
    const safeUrl = api.safeHttpsUrl(item.url);

    const card = document.createElement('article');
    card.className = 'question-card';
    card.dataset.challengeId = item.id;

    const tagsText = Array.isArray(item.tags) && item.tags.length > 0
        ? item.tags.slice(0, 3).map(escapeHTML).join(' · ')
        : '';

    const diffLabelText = item.difficultyLabel && item.difficultyLabel !== formatDifficultyAr(item.difficulty)
        ? `${formatDifficultyAr(item.difficulty)} (${escapeHTML(item.difficultyLabel)})`
        : formatDifficultyAr(item.difficulty);

    const solvedCountText = typeof item.solvedCount === 'number' && item.solvedCount > 0
        ? `<span aria-hidden="true">·</span><span class="tabular-nums">${item.solvedCount.toLocaleString('en-US')} حل</span>`
        : '';

    const tagsFragment = tagsText
        ? `<span aria-hidden="true">·</span><span>${tagsText}</span>`
        : '';

    const editorLang = item.language === 'csharp' || item.language === 'java' ? item.language : 'c';
    const solutionBlock = item.solution ? buildVsCodeEditorHtml(item.solution, editorLang) : '';
    const externalDetailPanel = !item.solution
        ? `<div class="original-detail-panel" style="display: none;"></div>`
        : '';

    const primaryActionHtml = item.solution
        ? `<button type="button" class="show-ans-btn"><i class="fas fa-code"></i> عرض الحل في VS Code</button>`
        : `<button type="button" class="show-ans-btn js-open-detail"><i class="fas fa-book-open"></i> عرض السؤال والحل</button>`;

    const externalSiteLink = safeUrl
        ? `<a href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer" class="secondary-action-btn"><i class="fas fa-arrow-up-right-from-square"></i> فتح في ${escapeHTML(item.sourceLabel)}</a>`
        : '';

    card.innerHTML = `
        <div class="q-meta-line">
            <span class="q-source-name">${escapeHTML(item.sourceLabel)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHTML(formatLanguageLabel(item))}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHTML(getTrackLabel(item.category))}</span>
            <span aria-hidden="true">·</span>
            <span class="q-diff-text ${escapeHTML(item.difficulty)}">${diffLabelText}</span>
            ${solvedCountText}
            ${tagsFragment}
        </div>
        <h3 class="q-title">${escapeHTML(item.title)}</h3>
        <p class="q-desc">${escapeHTML(item.description || '')}</p>
        <div class="q-actions-row">
            <div class="q-primary-actions">
                ${primaryActionHtml}
                ${externalSiteLink}
            </div>
            <div class="q-utility-actions">
                <button type="button" class="icon-toggle-btn js-solve-btn ${isSolved ? 'is-solved' : ''}" aria-pressed="${isSolved}">
                    <i class="fas ${isSolved ? 'fa-check-circle' : 'fa-circle'}"></i>
                    <span>${isSolved ? 'تم الحل' : 'تحديد كمحلول'}</span>
                </button>
                <button type="button" class="icon-toggle-btn js-bookmark-btn ${isBookmarked ? 'is-bookmarked' : ''}" aria-pressed="${isBookmarked}">
                    <i class="fas fa-bookmark"></i>
                    <span>${isBookmarked ? 'محفوظ' : 'حفظ'}</span>
                </button>
            </div>
        </div>
        ${solutionBlock}
        ${externalDetailPanel}
    `;

    const showBtn = card.querySelector('.show-ans-btn');
    if (showBtn && item.solution) {
        showBtn.addEventListener('click', () => toggleAnswer(showBtn));
    }

    const detailBtn = card.querySelector('.js-open-detail');
    const detailPanel = card.querySelector('.original-detail-panel');
    if (detailBtn && detailPanel) {
        let loaded = false;
        detailBtn.addEventListener('click', async () => {
            const isHidden = detailPanel.style.display === 'none';
            if (!isHidden) {
                detailPanel.style.display = 'none';
                detailBtn.classList.remove('active');
                detailBtn.innerHTML = '<i class="fas fa-book-open"></i> عرض السؤال والحل';
                return;
            }

            detailPanel.style.display = 'flex';
            detailBtn.classList.add('active');
            detailBtn.innerHTML = '<i class="fas fa-eye-slash"></i> إخفاء السؤال والحل';

            if (loaded) return;
            detailPanel.innerHTML = '<div class="loading-state">جاري جلب نص السؤال والحل من الموقع الأصلي...</div>';

            try {
                const detail = await api.fetchChallengeDetail(item.id);
                const codeToDisplay = detail.solutionCode || detail.starterCode;
                const codeRoleLabel = detail.solutionCode ? 'الحل المرجعي' : 'قالب البداية (Starter)';
                const codeLang = detail.language === 'csharp' || detail.language === 'java' ? detail.language : 'c';

                const codeSectionHtml = codeToDisplay
                    ? `
                        <div class="detail-solution-heading">
                            <span>${detail.solutionCode ? 'الإجابة في VS Code' : 'قالب الحل في VS Code'}</span>
                            ${detail.solutionNote ? `<span class="detail-solution-note">${escapeHTML(detail.solutionNote)}</span>` : ''}
                        </div>
                        ${buildVsCodeEditorHtml(codeToDisplay, codeLang, { visible: true, customLabel: codeRoleLabel })}
                    `
                    : (detail.solutionNote ? `<div class="detail-solution-note">${escapeHTML(detail.solutionNote)}</div>` : '');

                detailPanel.innerHTML = `
                    <div class="original-panel-header">
                        <span>نص السؤال كما في ${escapeHTML(item.sourceLabel)}</span>
                    </div>
                    <div class="original-statement-box">
                        ${renderOriginalStatementBlocks(detail.blocks)}
                    </div>
                    ${codeSectionHtml}
                `;

                const copyBtn = detailPanel.querySelector('.copy-btn');
                if (copyBtn && codeToDisplay) {
                    copyBtn.addEventListener('click', () => copyRawSolution(copyBtn, codeToDisplay));
                }
                loaded = true;
            } catch (err) {
                detailPanel.innerHTML = `<div class="error">${escapeHTML(err.message || 'تعذر تحميل السؤال من المصدر.')}</div>`;
            }
        });
    }

    const copyBtn = card.querySelector('.copy-btn');
    if (copyBtn && item.solution) {
        copyBtn.addEventListener('click', () => copyRawSolution(copyBtn, item.solution));
    }

    const solveBtn = card.querySelector('.js-solve-btn');
    if (solveBtn) {
        solveBtn.addEventListener('click', () => {
            state.solvedIds = api.toggleSolvedId(item.id);
            const active = state.solvedIds.has(item.id);
            solveBtn.classList.toggle('is-solved', active);
            solveBtn.setAttribute('aria-pressed', String(active));
            solveBtn.innerHTML = `<i class="fas ${active ? 'fa-check-circle' : 'fa-circle'}"></i><span>${active ? 'تم الحل' : 'تحديد كمحلول'}</span>`;
            updateDashboardStats();
        });
    }

    const bookmarkBtn = card.querySelector('.js-bookmark-btn');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', () => {
            state.bookmarkedIds = api.toggleBookmarkedId(item.id);
            const active = state.bookmarkedIds.has(item.id);
            bookmarkBtn.classList.toggle('is-bookmarked', active);
            bookmarkBtn.setAttribute('aria-pressed', String(active));
            bookmarkBtn.innerHTML = `<i class="fas fa-bookmark"></i><span>${active ? 'محفوظ' : 'حفظ'}</span>`;
            if (state.sourceFilter === 'bookmarked') {
                renderExplorerFeed();
            }
        });
    }

    return card;
}

function toggleAnswer(btn) {
    const card = btn.closest('.question-card');
    const wrapper = card ? card.querySelector('.answer-wrapper') : btn.nextElementSibling;
    if (!wrapper) return;
    const isHidden = wrapper.style.display === 'none';
    if (isHidden) {
        wrapper.style.display = 'block';
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-eye-slash"></i> إخفاء المحرر';
    } else {
        wrapper.style.display = 'none';
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-code"></i> عرض الحل في VS Code';
    }
}

function copyRawSolution(btn, rawCode) {
    navigator.clipboard.writeText(rawCode).then(() => {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> تم النسخ';
        setTimeout(() => {
            btn.innerHTML = originalHtml;
        }, 1800);
    }).catch(() => {
        // Clipboard permission denied
    });
}

function matchesLanguage(item, langFilter) {
    if (!langFilter || langFilter === 'all') return true;
    if (Array.isArray(item.languages) && item.languages.includes(langFilter)) return true;
    return item.language === langFilter || item.language === 'multi';
}

function getFilteredChallenges() {
    return state.allChallenges.filter((item) => {
        if (state.sourceFilter === 'bookmarked') {
            if (!state.bookmarkedIds.has(item.id)) return false;
        } else if (state.sourceFilter !== 'all' && item.source !== state.sourceFilter) {
            return false;
        }

        if (!matchesLanguage(item, state.languageFilter)) {
            return false;
        }

        if (state.categoryFilter !== 'all' && item.category !== state.categoryFilter) {
            return false;
        }

        if (state.difficultyFilter !== 'all' && item.difficulty !== state.difficultyFilter) {
            return false;
        }

        if (state.searchQuery) {
            const hay = `${item.title} ${item.description || ''} ${(item.tags || []).join(' ')} ${item.sourceLabel} ${formatLanguageLabel(item)}`.toLowerCase();
            if (!hay.includes(state.searchQuery)) return false;
        }

        return true;
    });
}

function renderMainMenu() {
    const mainContainer = document.getElementById('main-content');
    if (!mainContainer) return;

    mainContainer.innerHTML = '';

    const cTracks = programmingData.map((section, index) => ({
        key: TRACK_KEYS[index],
        language: 'c',
        languageLabel: 'C',
        title: section.title,
        desc: TRACK_INFO[index] ? TRACK_INFO[index].desc : '',
        icon: TRACK_ICONS[index],
        href: `section${index + 1}.html`,
        baseCount: section.questions.length
    }));

    const oopTracks = getOopTracks().map((t) => ({
        key: t.key,
        language: t.language,
        languageLabel: `${t.languageLabel} OOP`,
        title: t.title,
        desc: t.desc,
        icon: t.icon,
        href: `track.html?track=${encodeURIComponent(t.key)}`,
        baseCount: t.questions.length
    }));

    const allTracks = [...cTracks, ...oopTracks].filter((t) => (
        state.trackLangFilter === 'all' || t.language === state.trackLangFilter
    ));

    allTracks.forEach((track, idx) => {
        const liveTrackCount = state.allChallenges.filter((item) => item.category === track.key).length;
        const countDisplay = liveTrackCount > 0 ? liveTrackCount : track.baseCount;

        const card = document.createElement('div');
        card.className = 'section-card';
        card.style.setProperty('--stagger-idx', String(Math.min(idx, 8)));
        card.innerHTML = `
            <div class="track-card-top">
                <span class="track-icon"><i class="fas ${escapeHTML(track.icon)}"></i></span>
                <span class="track-count-text tabular-nums">${escapeHTML(track.languageLabel)} · ${countDisplay} تحدي</span>
            </div>
            <div>
                <h3>${escapeHTML(track.title)}</h3>
                <p class="track-desc">${escapeHTML(track.desc)}</p>
            </div>
            <div class="track-actions">
                <a href="${escapeHTML(track.href)}" class="start-btn">فتح المسار</a>
                <button type="button" class="secondary-action-btn js-filter-track" data-track="${escapeHTML(track.key)}" data-lang="${escapeHTML(track.language)}">تصفية هنا</button>
            </div>
        `;

        const filterBtn = card.querySelector('.js-filter-track');
        if (filterBtn) {
            filterBtn.addEventListener('click', () => {
                state.categoryFilter = track.key;
                state.languageFilter = track.language;
                state.visibleLimit = 24;
                const catSelect = document.getElementById('category-filter-select');
                if (catSelect) catSelect.value = track.key;
                const langSelect = document.getElementById('language-filter-select');
                if (langSelect) langSelect.value = track.language;
                renderExplorerFeed();
                const explorerEl = document.getElementById('explorer-section');
                if (explorerEl) explorerEl.scrollIntoView({ behavior: 'smooth' });
            });
        }

        mainContainer.appendChild(card);
    });
}

function renderExplorerFeed() {
    const feedEl = document.getElementById('challenges-feed');
    const countLabel = document.getElementById('explorer-count-label');
    const loadMoreWrap = document.getElementById('load-more-container');
    if (!feedEl) return;

    const filtered = getFilteredChallenges();
    if (countLabel) {
        countLabel.textContent = `${filtered.length} تحدي`;
    }

    feedEl.innerHTML = '';
    if (filtered.length === 0) {
        feedEl.innerHTML = `
            <div class="empty-state">
                <p>لا توجد تحديات مطابقة لخيارات التصفية الحالية. جرّب تغيير اللغة أو المصدر أو كلمة البحث.</p>
            </div>
        `;
        if (loadMoreWrap) loadMoreWrap.style.display = 'none';
        return;
    }

    const slice = filtered.slice(0, state.visibleLimit);
    slice.forEach((item, idx) => {
        const card = createChallengeCard(item);
        card.style.setProperty('--stagger-idx', String(Math.min(idx, 8)));
        feedEl.appendChild(card);
    });

    if (loadMoreWrap) {
        loadMoreWrap.style.display = filtered.length > state.visibleLimit ? 'block' : 'none';
    }
}

function updateDashboardStats() {
    const totalEl = document.getElementById('stat-total-count');
    const sourcesEl = document.getElementById('stat-sources-count');
    const solvedEl = document.getElementById('stat-solved-count');

    if (totalEl) totalEl.textContent = String(state.allChallenges.length);
    if (solvedEl) solvedEl.textContent = String(state.solvedIds.size);
    if (sourcesEl) {
        const activeExternal = Object.values(state.sourcesStatus || {}).filter((s) => s && s.ok).length;
        sourcesEl.textContent = String(1 + activeExternal);
    }
}

function updateSyncBanner(fromCache) {
    const textEl = document.getElementById('sync-status-text');
    const timeEl = document.getElementById('sync-last-updated');
    if (!textEl) return;

    const labels = {
        codeforces: 'Codeforces',
        codewars: 'Codewars',
        geeksforgeeks: 'GeeksforGeeks'
    };

    const parts = Object.entries(labels).map(([key, label]) => {
        const st = state.sourcesStatus[key];
        if (!st) return `${label}: قيد الانتظار`;
        return st.ok ? `${label} (${st.count})` : `${label} (غير متاح)`;
    });

    textEl.textContent = `${parts.join(' · ')}${fromCache ? ' · من الذاكرة المؤقتة' : ' · محدّث مباشرة'}`;

    if (timeEl && state.lastUpdated) {
        try {
            const d = new Date(state.lastUpdated);
            timeEl.textContent = `آخر تحديث: ${d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}`;
        } catch {
            timeEl.textContent = '';
        }
    }
}

async function loadAllChallenges({ force = false } = {}) {
    const api = getApi();
    state.solvedIds = api.getSolvedIds();
    state.bookmarkedIds = api.getBookmarkedIds();

    const builtinC = api.normalizeBuiltinSections(programmingData);
    const builtinOop = getOopItems();
    const customKatas = api.getCustomKatas();

    if (state.allChallenges.length === 0) {
        state.allChallenges = [...customKatas, ...builtinOop, ...builtinC];
        renderMainMenu();
        renderExplorerFeed();
        updateDashboardStats();
    }

    const refreshBtn = document.getElementById('refresh-sources-btn');
    const refreshIcon = refreshBtn ? refreshBtn.querySelector('i') : null;
    if (refreshBtn) {
        refreshBtn.disabled = true;
    }
    if (refreshIcon) {
        refreshIcon.classList.add('fa-spin');
    }

    const liveResult = await api.fetchLiveChallenges({ force });
    const liveItems = Array.isArray(liveResult.items) ? liveResult.items : [];

    const seen = new Set();
    const merged = [];
    for (const item of [...customKatas, ...builtinOop, ...liveItems, ...builtinC]) {
        if (!seen.has(item.id)) {
            seen.add(item.id);
            merged.push(item);
        }
    }

    state.allChallenges = merged;
    state.sourcesStatus = liveResult.sourcesStatus || {};
    state.lastUpdated = liveResult.lastUpdated;

    renderMainMenu();
    renderExplorerFeed();
    updateDashboardStats();
    updateSyncBanner(Boolean(liveResult.fromClientCache));

    if (refreshBtn) {
        refreshBtn.disabled = false;
    }
    if (refreshIcon) {
        refreshIcon.classList.remove('fa-spin');
    }
}

function bindExplorerEvents() {
    const trackLangTabs = document.querySelectorAll('[data-track-lang]');
    trackLangTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            trackLangTabs.forEach((t) => t.classList.remove('active'));
            tab.classList.add('active');
            state.trackLangFilter = tab.dataset.trackLang || 'all';
            renderMainMenu();
        });
    });

    const sourceTabs = document.querySelectorAll('.source-tabs .filter-tab');
    sourceTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            sourceTabs.forEach((t) => t.classList.remove('active'));
            tab.classList.add('active');
            state.sourceFilter = tab.dataset.source || 'all';
            state.visibleLimit = 24;
            renderExplorerFeed();
        });
    });

    const diffTabs = document.querySelectorAll('.difficulty-group .diff-tab');
    diffTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            diffTabs.forEach((t) => t.classList.remove('active'));
            tab.classList.add('active');
            state.difficultyFilter = tab.dataset.difficulty || 'all';
            state.visibleLimit = 24;
            renderExplorerFeed();
        });
    });

    const langSelect = document.getElementById('language-filter-select');
    if (langSelect) {
        langSelect.addEventListener('change', () => {
            state.languageFilter = langSelect.value || 'all';
            state.visibleLimit = 24;
            renderExplorerFeed();
        });
    }

    const categorySelect = document.getElementById('category-filter-select');
    if (categorySelect) {
        categorySelect.addEventListener('change', () => {
            state.categoryFilter = categorySelect.value || 'all';
            state.visibleLimit = 24;
            renderExplorerFeed();
        });
    }

    const searchInput = document.getElementById('challenge-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            state.searchQuery = searchInput.value.trim().toLowerCase();
            state.visibleLimit = 24;
            renderExplorerFeed();
        });
    }

    const refreshBtn = document.getElementById('refresh-sources-btn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => loadAllChallenges({ force: true }));
    }

    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            state.visibleLimit += 24;
            renderExplorerFeed();
        });
    }

    const kataForm = document.getElementById('kata-import-form');
    if (kataForm) {
        kataForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const input = document.getElementById('kata-slug-input');
            const feedback = document.getElementById('kata-import-feedback');
            const submitBtn = document.getElementById('kata-import-submit');
            if (!input || !feedback || !submitBtn) return;

            const slug = input.value.trim();
            if (!slug) {
                feedback.textContent = 'يرجى إدخال Slug صالح للتحدي من Codewars.';
                return;
            }

            submitBtn.disabled = true;
            feedback.textContent = 'جاري جلب التحدي من Codewars...';

            try {
                const api = getApi();
                const kata = await api.lookupCodewarsKata(slug);
                state.allChallenges = [
                    kata,
                    ...state.allChallenges.filter((item) => item.id !== kata.id)
                ];
                state.sourceFilter = 'codewars';
                sourceTabs.forEach((t) => {
                    t.classList.toggle('active', t.dataset.source === 'codewars');
                });
                state.languageFilter = 'all';
                if (langSelect) langSelect.value = 'all';
                state.categoryFilter = 'all';
                if (categorySelect) categorySelect.value = 'all';
                state.searchQuery = '';
                if (searchInput) searchInput.value = '';
                renderMainMenu();
                renderExplorerFeed();
                updateDashboardStats();
                input.value = '';
                feedback.textContent = `تمت إضافة "${kata.title}" بنجاح.`;
            } catch (err) {
                feedback.textContent = err.message || 'تعذر جلب التحدي.';
            } finally {
                submitBtn.disabled = false;
            }
        });
    }
}

/* --- محرك عرض صفحة المسار المشترك (لأقسام C و C# OOP و Java OOP) --- */
async function renderTrackContent({ trackKey, title, arTitle, desc, builtinItems }) {
    const container = document.getElementById('section-content');
    if (!container) return;

    const api = getApi();
    state.solvedIds = api.getSolvedIds();
    state.bookmarkedIds = api.getBookmarkedIds();

    document.title = `${title} | ${arTitle}`;
    const h1 = document.querySelector('.main-header h1');
    if (h1) h1.textContent = `${title} — ${arTitle}`;
    const tagline = document.querySelector('.main-header .tagline');
    if (tagline) tagline.textContent = desc;

    let sectionSource = 'all';
    let sectionQuery = '';
    let combinedForSection = [...builtinItems];

    let toolbar = document.getElementById('section-dynamic-toolbar');
    if (!toolbar) {
        toolbar = document.createElement('div');
        toolbar.id = 'section-dynamic-toolbar';
        toolbar.className = 'explorer-toolbar section-toolbar';
        toolbar.innerHTML = `
            <div class="source-tabs" role="tablist" aria-label="تصفية تحديات المسار حسب المصدر">
                <button type="button" class="filter-tab active" data-sec-source="all">الكل</button>
                <button type="button" class="filter-tab" data-sec-source="builtin">الأساسية</button>
                <button type="button" class="filter-tab" data-sec-source="codeforces">Codeforces</button>
                <button type="button" class="filter-tab" data-sec-source="codewars">Codewars</button>
                <button type="button" class="filter-tab" data-sec-source="geeksforgeeks">GeeksforGeeks</button>
            </div>
            <div class="search-field">
                <i class="fas fa-search"></i>
                <input type="search" id="section-search-input" placeholder="ابحث داخل هذا المسار..." aria-label="بحث داخل المسار" />
            </div>
        `;
        container.parentNode.insertBefore(toolbar, container);
    }

    function paintSectionItems() {
        const filtered = combinedForSection.filter((item) => {
            if (sectionSource !== 'all' && item.source !== sectionSource) return false;
            if (sectionQuery) {
                const hay = `${item.title} ${item.description || ''} ${(item.tags || []).join(' ')}`.toLowerCase();
                if (!hay.includes(sectionQuery)) return false;
            }
            return true;
        });

        container.innerHTML = '';
        if (filtered.length === 0) {
            container.innerHTML = "<div class='empty-state'><p>لا توجد تحديات مطابقة في هذا المسار حالياً.</p></div>";
            return;
        }
        filtered.forEach((item, idx) => {
            const card = createChallengeCard(item);
            card.style.setProperty('--stagger-idx', String(Math.min(idx, 8)));
            container.appendChild(card);
        });
    }

    toolbar.querySelectorAll('[data-sec-source]').forEach((btn) => {
        btn.addEventListener('click', () => {
            toolbar.querySelectorAll('[data-sec-source]').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            sectionSource = btn.dataset.secSource || 'all';
            paintSectionItems();
        });
    });

    const secSearch = toolbar.querySelector('#section-search-input');
    if (secSearch) {
        secSearch.addEventListener('input', () => {
            sectionQuery = secSearch.value.trim().toLowerCase();
            paintSectionItems();
        });
    }

    paintSectionItems();

    try {
        const live = await api.fetchLiveChallenges({ force: false });
        const liveForTrack = (live.items || []).filter((item) => item.category === trackKey);
        const customForTrack = api.getCustomKatas().filter((item) => item.category === trackKey);
        const seen = new Set();
        const merged = [];
        for (const item of [...builtinItems, ...customForTrack, ...liveForTrack]) {
            if (!seen.has(item.id)) {
                seen.add(item.id);
                merged.push(item);
            }
        }
        combinedForSection = merged;
        paintSectionItems();
    } catch {
        // Keep built-in items rendered
    }
}

/* --- دعم صفحات لغة C الداخلية (section1.html .. section8.html) --- */
async function renderSection(sectionIndex) {
    const container = document.getElementById('section-content');
    const data = programmingData[sectionIndex];
    if (!container) return;
    if (!data) {
        container.innerHTML = "<div class='error'>البيانات غير متوفرة لهذا القسم حالياً.</div>";
        return;
    }

    const api = getApi();
    const trackKey = TRACK_KEYS[sectionIndex] || 'basics';
    const trackMeta = TRACK_INFO[sectionIndex];
    const builtinForTrack = api.normalizeBuiltinSections(programmingData)
        .filter((item) => item.category === trackKey);

    await renderTrackContent({
        trackKey,
        title: data.title,
        arTitle: trackMeta ? trackMeta.ar : data.title,
        desc: trackMeta ? trackMeta.desc : '',
        builtinItems: builtinForTrack
    });
}

/* --- دعم صفحات C# و Java OOP الداخلية (track.html?track=...) --- */
async function renderOopTrackPage(trackKey) {
    const container = document.getElementById('section-content');
    if (!container) return;

    const track = getOopTracks().find((t) => t.key === trackKey);
    if (!track) {
        container.innerHTML = "<div class='error'>المسار المطلوب غير موجود.</div>";
        return;
    }

    const builtinItems = getOopItems().filter((item) => item.category === trackKey);
    await renderTrackContent({
        trackKey: track.key,
        title: track.title,
        arTitle: track.ar,
        desc: track.desc,
        builtinItems
    });
}

function toggleTheme() {
    const root = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (root.getAttribute('data-theme') === 'dark') {
        root.removeAttribute('data-theme');
        if (icon) icon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        root.setAttribute('data-theme', 'dark');
        if (icon) icon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    }
}

function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    const icon = document.getElementById('theme-icon');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (icon) icon.className = 'fas fa-sun';
    }
}

/* --- تأثيرات حركية خفيفة بطابع البرمجة والكود --- */
function initHeroCodeTyping() {
    const langEl = document.getElementById('hero-code-lang');
    const typedEl = document.getElementById('hero-code-typed');
    if (!langEl || !typedEl) return;

    const snippets = [
        { lang: 'C', code: 'int binarySearch(int a[], int n, int key);' },
        { lang: 'C#', code: 'public override double CalculateArea() => Math.PI * r * r;' },
        { lang: 'Java', code: 'public interface Drawable { void render(Canvas c); }' },
        { lang: 'C', code: 'struct Node { int value; struct Node *next; };' }
    ];

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
        langEl.textContent = snippets[0].lang;
        typedEl.innerHTML = highlightLineTokens(snippets[0].code);
        return;
    }

    let snippetIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
        const current = snippets[snippetIdx];
        langEl.textContent = current.lang;

        if (!deleting) {
            charIdx++;
            typedEl.innerHTML = highlightLineTokens(current.code.slice(0, charIdx));
            if (charIdx >= current.code.length) {
                deleting = true;
                setTimeout(tick, 1800);
                return;
            }
            setTimeout(tick, 34);
        } else {
            charIdx -= 2;
            if (charIdx <= 0) {
                charIdx = 0;
                deleting = false;
                snippetIdx = (snippetIdx + 1) % snippets.length;
                typedEl.textContent = '';
                setTimeout(tick, 280);
                return;
            }
            typedEl.innerHTML = highlightLineTokens(current.code.slice(0, charIdx));
            setTimeout(tick, 18);
        }
    }

    tick();
}

function initAmbientCodeCanvas() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    if (document.getElementById('code-ambient-canvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'code-ambient-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tokens = ['{ }', '< />', '=>', '::', ';', '()', '[]', '0x1', '++', '->'];
    let particles = [];
    let width = 0;
    let height = 0;

    function setup() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.max(14, Math.min(28, Math.floor(width / 55)));
        particles = Array.from({ length: count }, (_, idx) => ({
            x: (width / count) * idx + Math.random() * 40,
            y: Math.random() * height,
            speed: 0.18 + Math.random() * 0.28,
            drift: (Math.random() - 0.5) * 0.12,
            size: 12 + Math.floor(Math.random() * 5),
            alpha: 0.06 + Math.random() * 0.06,
            token: tokens[idx % tokens.length]
        }));
    }

    setup();
    window.addEventListener('resize', setup, { passive: true });

    let lastFrame = 0;
    function draw(now) {
        requestAnimationFrame(draw);
        if (document.hidden || now - lastFrame < 32) return;
        lastFrame = now;

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const rgb = isDark ? '96, 165, 250' : '37, 99, 235';

        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
            p.y -= p.speed;
            p.x += p.drift;
            if (p.y < -24) {
                p.y = height + 24;
                p.x = Math.random() * width;
            }
            if (p.x < -30) p.x = width + 20;
            if (p.x > width + 30) p.x = -20;

            ctx.font = `500 ${p.size}px "Fira Code", monospace`;
            ctx.fillStyle = `rgba(${rgb}, ${isDark ? p.alpha * 1.25 : p.alpha})`;
            ctx.fillText(p.token, p.x, p.y);
        }
    }

    requestAnimationFrame(draw);
}

function initScrollToTopButton() {
    if (document.getElementById('scroll-top-btn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'scroll-top-btn';
    btn.className = 'scroll-top-btn';
    btn.title = 'العودة إلى الأعلى';
    btn.setAttribute('aria-label', 'العودة إلى أعلى الصفحة');
    btn.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
    document.body.appendChild(btn);

    const toggleVisibility = () => {
        btn.classList.toggle('is-visible', window.scrollY > 240);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', () => {
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
            top: 0,
            behavior: reduced ? 'auto' : 'smooth'
        });
    });
}

window.addEventListener('DOMContentLoaded', () => {
    applySavedTheme();
    initHeroCodeTyping();
    initAmbientCodeCanvas();
    initScrollToTopButton();
    if (document.getElementById('challenges-feed')) {
        bindExplorerEvents();
        loadAllChallenges({ force: false });
    } else if (document.getElementById('main-content')) {
        renderMainMenu();
    }
});