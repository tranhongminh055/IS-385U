using System;
using System.Numerics;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

class Program
{
    static void Main()
    {
        Console.Write("Nhập n (số nguyên không âm): ");
        string input = Console.ReadLine();

        if (!int.TryParse(input, out int n) || n < 0)
        {
            Console.WriteLine(" Giá trị n không hợp lệ. Vui lòng nhập số nguyên >= 0.");
            return;
        }

        BigInteger result = 1;

        for (int i = 1; i <= n; i++)
        {
            result *= i;
        }

        Console.WriteLine($"\n {n}! = {result}");
    }
}
