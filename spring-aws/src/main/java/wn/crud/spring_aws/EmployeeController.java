package wn.crud.spring_aws;

import org.springframework.web.bind.annotation.*;
import wn.crud.spring_aws.entity.Employee;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:5173") // Vite
public class EmployeeController {

    List<Employee> employees = List.of(
            new Employee(1L, "John", "Doe", "john.doe@example.com", null, null),
            new Employee(2L, "Jane", "Smith", "jane.smith@example.com", null, null),
            new Employee(3L, "Bob", "Johnson", "bob.johnson@example.com", null, null)
    );

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employees;
    }

    @GetMapping("/{id}")
    public Employee getEmployee(@PathVariable Long id) {
        return employees.stream()
                .filter(employee -> employee.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        // Implementation for creating an employee
        employees.add(employee);
        return employee; // Placeholder return
    }


    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable Long id,
            @RequestBody Employee employee) {
                employees = employees.stream()
                        .map(e -> e.getId().equals(id) ? employee : e)
                        .toList();
                return employee;
            }

    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        employees = employees.stream()
                .filter(employee -> !employee.getId().equals(id))
                .toList();
    }
}