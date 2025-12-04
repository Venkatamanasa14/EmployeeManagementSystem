package com.example.demo.services;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import com.example.demo.entity.Employee;
import com.example.demo.repository.EmployeeRepository;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository repo;

    public Page<Employee> getEmployees(String keyword, int page, int size, String sortBy) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy));
        if (keyword == null || keyword.isEmpty()) {
            return repo.findAll(pageable);
        }
        return repo.findByNameContaining(keyword, pageable);
    }

    public Employee getEmployee(Long id) {
        return repo.findById(id).orElse(null);
    }

    public Employee saveEmployee(Employee employee) {
        return repo.save(employee);
    }

    public void deleteEmployee(Long id) {
        repo.deleteById(id);
    }
}
