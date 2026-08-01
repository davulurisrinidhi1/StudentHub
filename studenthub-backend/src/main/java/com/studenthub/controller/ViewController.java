package com.studenthub.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class ViewController {

    @RequestMapping(value = { 
        "/", 
        "/login", 
        "/dashboard", 
        "/students", 
        "/students/**", 
        "/add-student", 
        "/edit-student/**", 
        "/search", 
        "/profile", 
        "/settings" 
    })
    public String forward() {
        return "forward:/index.html";
    }
}
