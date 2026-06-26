#include <iostream>
using namespace std;

int main()
{
    int tea = 50;
    int pizza = 130;
    int coffee = 450;

    int totalBill = tea + pizza + coffee;

    cout << "Tea: Rs " << tea << endl;
    cout << "Pizza: Rs " << pizza << endl;
    cout << "Coffee: Rs " << coffee << endl;
    cout << "------------------" << endl;
    cout << "Total Bill: Rs " << totalBill << endl;

    return 0;
}
