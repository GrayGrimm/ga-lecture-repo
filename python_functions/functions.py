def add_nums(a, b):
        #statment
        return a + b
# print(add_nums(10, 5))
# print(add_nums(13, 243))

def do_nothing():
    #pass is like a plasceholder for the statment bcuz python needs a statment
    pass
# print(do_nothing())
# prints: None


def print_banner(text):
    print("=======================")
    print(text)
    print("=======================")

# print_banner('Hello World')


# nums = [1, 3, 2, 6, 5]
# odds = list(filter(lambda num: num % 2, nums))

# print(odds)

def print_fruits(*args):
     print(type(args), args)

     for arg in args:
          print(arg)

# print_fruits('apple', 'orange', 'kiwi', 'banana', 'cherry')


def make_employee(role, **kwargs):
    print(kwargs)
    # prints: {'first': 'Sam', 'middle': 'Harris', 'last': 'Altman'}
    print(type(kwargs))
    # prints: <class 'dict'>
    # kwargs is a dictionary - you can use it anywhere you'd use one:
    employee = {"role": role, "name": kwargs}
    return employee

print(make_employee("CEO", first="Sam", middle="Harris", last="Altman"))
# prints: {
#     'role': 'CEO',
#     'name': {'first': 'Sam', 'middle': 'Harris', 'last': 'Altman'}
# }


# print(make_employee("CEO"))
# prints: { 'role': 'CEO' }
# prints: { 'role': 'CEO' }

def arg_demo(pos1, pos2, *args, **kwargs):
    print(f'Positional params: {pos1}, {pos2}')
    print('*args:')
    for arg in args:
        print(' ', arg)
    print('**kwargs:')
    for keyword, value in kwargs.items():
        print(f'  {keyword}: {value}')

arg_demo('A', 'B', 1, 2, 3, color='purple', shape='circle')
