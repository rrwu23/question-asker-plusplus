namespace hi
{
    class Main
    {
        static void Main(string[] args)
        {//unsafe
            int? x = 7;
            int* p = &x;
            p = null;
            Console.WriteLine($"{x}");
        }
    }
}
