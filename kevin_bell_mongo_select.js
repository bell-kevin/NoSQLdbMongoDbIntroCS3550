// Query 1: Select all departments
db.departments.find({})

// Query 2: Select department with dept_no 'd1'
db.departments.find({"dept_no":"d1"})

// Query 3: Select department with dept_name 'Research'
db.departments.find({"dept_name":"Research"})

// Query 4: Select departments with location 'Ogden'
db.departments.find({"location":"Ogden"})

// Query 5: Select departments where dept_name is 'Research' or 'Sales'
db.departments.find({"dept_name": {$in:["Research","Sales"]}})

// Query 6: Select department where location is 'Ogden' and dept_name is 'Research'
db.departments.find({"location":"Ogden", "dept_name": "Research"})

// Query 7: Select all employees
db.employees.find({})

// Query 8: Select employees in department 'Research'
db.employees.find({"department.dept_no": "d1"})

// Query 9: Select employees with last name 'Jones'
db.employees.find({"last_name": "Jones"})

// Query 10: Select employees in department 'Sales'
db.employees.find({"department.dept_no": "d2"})
