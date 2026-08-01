package com.studenthub.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.servlet.view.RedirectView;

@Controller
public class SpaController {

    @GetMapping(value = {"/", "/login", "/dashboard", "/students", "/students/{id:\\d+}", "/add-student", "/edit-student/{id:\\d+}", "/search", "/profile", "/settings"})
    public String forwardToIndex() {
        return "forward:/index.html";
    }

    @GetMapping(value = {"/v3/api-docs", "/v3/api-docs/**"})
    public RedirectView redirectV3ApiDocs() {
        return new RedirectView("/api-docs", true);
    }

    @GetMapping(value = {"/{path:^(?!api|assets|swagger-ui|v3|h2-console|.*\\..*$).*$}", "/{path:^(?!api|assets|swagger-ui|v3|h2-console|.*\\..*$).*$}/**"})
    public String forwardUnknownRoutesToIndex() {
        return "forward:/index.html";
    }
}
