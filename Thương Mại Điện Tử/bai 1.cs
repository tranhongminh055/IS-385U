using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace bai_1
{
     class Program
    {
        static void Main(string[] args)
        {
            
            Console.WriteLine("Nhap vai n: ");
            int n = int .Parse(Console.ReadLine());
            int S = 0;
            for (int i = 1; i <= n; i++)
            {
                S = S + i;
            }
            Console.WriteLine("Ket qua: " + S);
            Console.ReadKey();
        }
    }
}