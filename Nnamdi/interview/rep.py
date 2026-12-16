# Question 1
# Write a Python function called count_frequency() 
# that returns a dictionary showing how many times each number appears.

#Question 2
# Write a function called find_duplicates() 
# that returns the numbers appearing more than once.
# Don't return the same duplicate more than once.

# Questions 3
# Write a Python function called is_palindrome(word) 
# that returns True if the word is a palindrome and False otherwise.

# Question 4
# Write a function that returns the second-largest unique number.
# Test: 
[10, 5, 8, 20, 20, 15]  # Expected: 15
[-10, -5, -2, -8]       # Expected: -5
[5, 5, 5]               # Expected: None
[10, 0]                 # Expected: 0

# Question 5
# Suppose you have a table called Users:
# id	name	email
# 1	    Ada	    ada@gmail.com
# 2	    John	john@gmail.com
# 3	    Peter	peter@gmail.com

# Write an SQL query to change John's email address to john@example.com.

# Requirements:
# - Use UPDATE.
# - Use SET.
# - Use WHERE.

numbers = [1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 5, 3, 4, 5, 1, 6, 3, 10, 5, 8, 20, 20, 15]
# Solution 1
        
# Solution 2

# Solution 3

# Solution 4

# Solution 5


import json
import time

PATH = "/home/nnamdi/Documents/GITHUB/frontend-make-up-class/Nnamdi/interview/parcels.json"


def load_parcels(path):
    with open(path, "r", encoding="utf-8") as file:
        return json.load(file)


parcels = load_parcels(PATH)

target_id = parcels[-1]["tracking_code"]


def search_list(parcel_list, parcel_id):
    for parcel in parcel_list:
        if parcel["tracking_code"] == parcel_id:
            return parcel

    return None


# 2. Build dictionary index
parcel_index = {
    parcel["tracking_code"]: parcel
    for parcel in parcels
}


# 3. Dictionary lookup
def search_dict(parcel_dict, parcel_id):
    return parcel_dict.get(parcel_id)


# 4. Measure execution time
def measure_time(function, *args):
    start = time.perf_counter()

    result = function(*args)

    end = time.perf_counter()

    elapsed = end - start

    return result, elapsed


# Run both searches
list_result, list_time = measure_time(search_list, parcels, target_id)

dict_result, dict_time = measure_time(search_dict, parcel_index, target_id)


# Display results
print(f"Total parcels: {len(parcels)}")
print(f"Target parcel: {target_id}")

print("\nLIST SEARCH")
print(f"Found: {list_result is not None}")
print(f"Time: {list_time * 1000:.6f} ms")

print("\nDICTIONARY LOOKUP")
print(f"Found: {dict_result is not None}")
print(f"Time: {dict_time * 1000:.6f} ms")

if dict_time > 0:
    print(f"\nDictionary lookup was approximately {list_time / dict_time:.2f}x faster.")
