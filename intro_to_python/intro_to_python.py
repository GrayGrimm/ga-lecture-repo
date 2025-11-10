# This is a comment Python will ignore

'''
3 sets of double quotes for multi line
'''

"""
or 3 sets of double
"""

print('Hello World')

#Declaring a variable 
# it doesnt need const or let
num = 15

movie = 'Diehard'

#variables with 2 words use snake_case

my_number = 3
print(my_number)

my_number = -15
print(my_number)

#for convention use all caps and snake_case for consts

MY_FAVORITE_NUMBER = 3
#it can still be changes but this tell us and other devs that we want it to be constant

print(type('hello'))

print(type(4))

print(type(3.14))

print(type(3.))

#Boolean requires capitalization 

print(type(True))
print(type(False))

#NoneType

print(type(None))

#converting between types

num_tacos = 25
msg = "There are " + str(num_tacos) + " tacos."
print(msg)

new_num = 10 ** 2
print(new_num)

result = 4/2
print(result)

new_result = 4//2
print(new_result)

# this line of code:
num = num + 1
print(num)
# can be written with this shortcut operator:
num += 1
print(num)
# it also works for any of the other math operations:
num = num / 5
print(num)
# can be rewritten like this:
num /= 5
print(num)
# and this line:
num = num * 3
print(num)
# can be written as this:
num *= 3
print(num)
# and so on with the other operators

my_string = "A double-quoted string"
your_string = 'A single quoted string'

multiline_string = '''This is my string that
                      goes on multiple lines
                      for whatever reason'''


little_string = "bad"
medium_string = "super"
long_string = medium_string + little_string
print(long_string)
# prints: superbad

state = "Hawaii"
year = 1959
message = f'{state} was the last state to join the U.S. in {year}.'
print(message)
# prints: Hawaii was the last state to join the U.S. in 1959.

print("ace of spades".split(" "))
# prints: ['ace', 'of', 'spades']

# however, this won't work:
print("abcd".split(""))
# ValueError: empty separator

# instead, use the list() function like this:
print(list("abcd"))
# prints: ['a', 'b', 'c', 'd']

# get the index of a substring:
print("abcd".index("c"))    
# prints: 2
# this method raises an error if the substring is not found:
print("abcd".index("e"))
# ValueError: substring not found

# .find() is similar to .index() but returns -1 if the substring is not found
# this behavior may be preferable to raising an error:
print("abcd".find("e"))
# prints: -1

print("boo".upper())
# prints: 'BOO'

print("WHY???".lower())
# prints: 'why???'

print("Then I went to the store I like".replace("I", "you"))
# prints: 'Then you went to the store you like'

print("eggs" in "green eggs and ham")
# prints: True

print(len("Tacos"))
# prints: 5
#finds the length
