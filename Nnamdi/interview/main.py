parcels = [
    {"id": "PK001", "status": "Delivered"},
    {"id": "PK002", "status": "Pending"},
    {"id": "PK003", "status": "In Transit"}
]

# How would you restructure this data using a Python 
# dictionary to make retrieving a parcel's status by 
# its tracking ID more efficient?

parcel_index = {
    "PK001": {"status": "Delivered"},
    "PK002": {"status": "pending"},
    "PK003": {"status": "In Transit"}
}

print(parcel_index["PK001"]["status"])

parcel_index = {
    parcel["id"]: parcel
    for parcel in parcels  # The automatically convert all percels to set instead of dictionary
}

# This is a more effiecient way because 
# python sets uses hash table which gives a time complexity of O(1)

students = [
    {"id": 101, "name": "John", "score": 85},
    {"id": 102, "name": "Mary", "score": 90},
    {"id": 103, "name": "David", "score": 78}
]
# Your exercise:
# 1. Create a dictionary called student_index using dictionary comprehension.
# 2. Use each student's id as the dictionary key.
# 3. Store the entire student record as the value.
# 4. Write one line of code to retrieve Mary's score.

student_index = {
    student["id"]: student
    for student in students
}

print(student_index[102]["score"])

original = {
    "name": "Nnamdi",
    "skills": ["python","SQL", "FastAPI"]
}



# Mutable Default Argument
def add_skill(skill, skills=[]):
    skills.append(skill)
    return skills

print(add_skill("Python"))
print(add_skill("FastAPI"))

# Recommended Approach
def add_skill(skill, skills=None):
    if skills is None:
        skills = []

    skills.append(skill)
    return skills

# Exception Handling
def divide_numbers(a, b):
    try:
        result = a / b
        return result
    except ZeroDivisionError:
        return "Cannot divide by zero"
    finally:
        print("Division operation completed")

print(divide_numbers(10, 2))
print(divide_numbers(10, 0))
# Python executes the finally block before completing the function's return.


# List comprehension. 
#Pseudo code: [expression for item in iterable if condition]
# expression: What should go into the new list
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] 
even_numbers_squared = [number ** 2 for number in numbers if number % 2 == 0]
print(even_numbers_squared)

numbers = [2, 3, 4, 5, 6]
odd_numbers_cubes = [number ** 3 for number in numbers if number % 2 != 0]
print(odd_numbers_cubes)


# Functions, scope and return
total = 100

def calculate_total(price):
    total = price * 2
    return total

result = calculate_total(30)

print(result)
print(total)

# OOP fundamentals
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def increase_salary(self, amount):
        self.salary += amount
        #return self.salary

employee1 = Employee("Gbenga", 25000)
employee2 = Employee("Shola", 20000)
employee1.increase_salary(20000)
print(employee1.salary)

# Inheritance and method overriding
class Animal:
    def speak(self):
        return "Animal makes a sound"

class Dog(Animal):
    def speak(self):
        return "Dog barks"

class Cat(Animal):
  pass

# Encapsulation
class BankAccount():
    def __init__(self, balance):
        self.__balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount  
                                        # It helps protect the internal state of an object from accidental external modification.          
    def get_balance(self):
        return self.__balance

account = BankAccount(50000)

account.deposit(10000)

print(account.get_balance)
#print(account.__balance) #This will return an error because when you prefix an instance attribute with double underscores, Python applies a mechanism called name mangling (from self.__balance to self._BankAccount__balance.This helps prevent accidental access or overriding by subclasses  

# Composition versus inheritance
class Engine:
    def start(self):
        return "Engine started"

class Car:
    def __init__(self):
        self.engine = Engine()

    def start_car(self):
        return self.engine.start()

car = Car()
print(car.start_car())


# Python Decorators
# A decorator is a function that takes another function, adds or changes its behaviour, and returns a function.
def my_decorator(func):
    def wrapper():
        print("Before function")
        func()
        print("After function")
    return wrapper


@my_decorator
def greet():
    print("Hello!")


greet()


# Algorithmic problem-solving
numbers = [4, 7, 2, 9, 7, 3, 2, 8]
# Write Python code to find the second-largest unique number. Don't use sort() sorted() or set()

def find_second_largest(list):
    larget_number = float("-inf")
    second_largest_number = float("-inf")
    for number in list:
        if number > larget_number:
            second_largest_number = larget_number
            larget_number = number

        elif number != larget_number and number > second_largest_number:
            second_largest_number = number

    if second_largest_number == float("-inf"):
        return None
    
    return second_largest_number

print(find_second_largest(numbers))


# SQL fundamentals
#           Users
#       id	            name
#       1	            Ada
#       2	            John

#           Orders
#       id	user_id	       product
#       101	    1	       Laptop
#       102	    1	       Mouse
#       103	    2	       Keyboard


# Retrieve every customer's name alongside the products they ordered.
SELECT      Users.name, Orders.product
FROM        Users
INNER JOIN  Orders
ON          Users.id = Orders.user_id


# Retrieve only orders belonging to Ada.
SELECT      Users.name, Orders.product
FROM        Users
INNER JOIN  Orders
ON          Users.id = Orders.user_id
WHERE       Users.name = 'Ada'


# SQL query to know how many orders each customer has placed.
SELECT Users.name, COUNT(*) AS total_orders
FROM Users
INNER JOIN Orders
ON Users.id = Orders.user_id
GROUP BY Users.id, Users.name;
# GROUP BY user_id groups orders belonging to the same customer, allowing COUNT(*) to count the orders separately for each customer.
# Without GROUP BY, COUNT(*) would return just one number: the total number of orders across the entire table.

SELECT user_id, COUNT(*) AS total_orders
FROM Orders
GROUP BY user_id
HAVING COUNT(*) > 2;        # This returns only customers who have placed more than two orders.

UPDATE Users
SET email = 'john@example.com'
WHERE id = 2;

DELETE FROM Users
WHERE id = 2;


# Question 2
def add_item(item, items=[]): # Python evaluate default argument value once when the function is defined and not every time the function is called
    items.append(item)
    return items

print(add_item("apple"))
print(add_item("banana"))
print(add_item("orange"))

def add_fruit(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_fruit("Pineapple"))
print(add_fruit("cucumber"))
print(add_fruit("Papaya"))


# Question 3
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# Write a list comprehension that:
# 1. Selects only even numbers.
# 2. Squares each selected number.

squared_even_nums = [num ** 2 for num in numbers if num % 2 == 0]
print(squared_even_nums)


# Question 4 — Dictionary comprehension
students = [
    {"id": 101, "name": "Ada", "score": 85},
    {"id": 102, "name": "John", "score": 72},
    {"id": 103, "name": "Mary", "score": 91}
]
# Create a dictionary comprehension that produces a dictionary where:
# - Each student's id is the dictionary key.
# - The entire student dictionary is the value.

students_index = {
    student["id"]: student
    for student in students
}
print(students_index)
print(students_index[102]["name"])


# Question 6 — Functions and *args
# What does *args do in Python?
def calculate_total(*args):
    return sum(args)

print(calculate_total(10, 20, 30))


# Question 7 — **kwargs
def create_user(**kwargs):
    print(kwargs)

create_user(name="Ada", age=25, role="admin")

# Python lambda functions
# A lambda function is a small anonymous function — a function without a formal name, usually written in a single expression.

numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x ** 2, numbers)) # list() converts the resulting map object into a list. X is the parameter that receives each number from the list as map() processes it.
print(squared)

def square(x):
    return x ** 2
print(square(5))

square = lambda x: x ** 2   
print(square(5))

# lambda — keyword used to create the function.
# x — parameter.
# x ** 2 — expression whose result is returned automatically.

numbers = [1, 2, 3, 4, 5, 6, 7, 8]
even_numbers = list(filter(lambda num: num % 2 == 0, numbers))
print(even_numbers)

students = [
    {"name": "Ada", "score": 85},
    {"name": "John", "score": 72},
    {"name": "Mary", "score": 91}
]

sorted_students = sorted(
    students,
    key=lambda student: student["score"]
)
print(sorted_students)

# To sort in descending order
desc_sort = sorted(
    students,
    key=lambda student: student["score"],
    reverse=True

)
print(desc_sort)

products = [
    {"name": "Laptop", "price": 1200},
    {"name": "Mouse", "price": 25},
    {"name": "Keyboard", "price": 75}
]
# Write a Python statement using sorted() and a lambda function to sort the products from cheapest to most expensive.

sorted_products = sorted(
    products,
    key=lambda product: product["price"],
    reverse=False
)
print(sorted_products)

number_iterator = iter(numbers)
print(next(number_iterator))
print(next(number_iterator))
print(next(number_iterator))


# Data structures and algorithms
numbers = [1, 1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5]
# Write a Python function called count_frequency() that returns a dictionary showing how many times each number appears.

def count_frequency(numbers):
    freq = {}
    for num in numbers:
        if num in freq:
            freq[num] = freq[num] + 1   # freq[num] retrieves the current count.
        else:                           # freq[num] + 1 calculates the new count.
            freq[num] = 1               # freq[num] = 1 initialises a new count.
    return freq
print(count_frequency(numbers))

# freq[num] — This references the key num in the dictionary.
# = 1: Since num doesn't exist yet, Python creates the key num and assigns it the value 1.
# So the key (the number itself) and the initial value (its count) are added simultaneously in one assignment.



# Write a function called find_duplicates() 
# that returns the numbers appearing more than once.
numbers = [1, 2, 3, 2, 4, 5, 1, 6, 3]
def find_duplicate(numbers):
    seen = set()
    duplicate = set()

    for num in numbers:
        if num in seen:
            duplicate.add(num)
        else:
            seen.add(num)

    return list(duplicate)

print(find_duplicate(numbers))

# Write a Python function called is_palindrome(word) 
# that returns True if the word is a palindrome and False otherwise.

def is_palindrome(word):
    word = word.lower()

    left = 0
    right = len(word) - 1

    while left < right:
        if word[left] != word[right]:
            return False
        
        left += 1
        right -= 1

    return True

print(is_palindrome("Madam"))

numbers = [10, 5, 8, 20, 20, 15]
# Write a function that returns the second-largest unique number.
def find_second_largest_number(numbers):
    largest_number = float("-inf") # -inf represents negative infinity, which is smaller than every ordinary number.
    second_largest = float("-inf")

    for num in numbers:
        if num > largest_number:
            second_largest = largest_number
            largest_number = num
        elif num != largest_number and num > second_largest:
            second_largest = num

    if second_largest == float("-inf"):
        return None

    return second_largest

print(find_second_largest_number([10, 0]))

# Object-Oriented Programming (OOP)
class Car:
    def __init__(self, brand, color):
        self.brand = brand
        self.color = color

    def drive(self):
        print(f"{self.brand} is driving")

car1 = Car("Toyota", "Black")
car2 = Car("Honda", "White")