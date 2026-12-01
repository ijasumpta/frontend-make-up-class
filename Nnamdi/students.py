students = [
    { "id": 1, "name": "Ada", "age": 16, "subject": "Math", "score": 92, "enrolled": True },
    { "id": 2, "name": "Chidi", "age": 17, "subject": "Physics", "score": 88, "enrolled": True },
    { "id": 3, "name": "Amaka", "age": 16, "subject": "Biology", "score": 95, "enrolled": True },
    { "id": 4, "name": "Tunde", "age": 15, "subject": "Chemistry", "score": 81, "enrolled": False },
    { "id": 5, "name": "Zainab", "age": 17, "subject": "English", "score": 90, "enrolled": True },
]

class student():
    def __init__(self, name, age, score):
        self.name = name
        self.age = age
        self.score = score


    def print_score(self):
        return f"self.name score: {self.score}"
 

prices = [1000, 2000, 3000, 5000, 25000, 156000, 240000]

total = 0
for price in prices:
    total += price
        
print(total)