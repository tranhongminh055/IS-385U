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
        Console.Write("Nhập n (số nguyên dương): ");
        string input = Console.ReadLine();

        if (!BigInteger.TryParse(input, out BigInteger n) || n <= 0)
        {
            Console.WriteLine("Giá trị n không hợp lệ. Vui lòng nhập số nguyên dương.");
            return;
        }

        // Tính tổng bình phương
        BigInteger s = n * (n + 1) * (2 * n + 1) / 6;

        Console.WriteLine($"\n Tổng bình phương 1^2 + 2^2 + ... + {n}^2 = {s}");
    }
}
