package com.example.demo.controllers;

import com.example.demo.service.TrackService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/v1/toggle")
@CrossOrigin(origins = "http://localhost:5173")
public class TrackController {

    private final TrackService trackService;

    @GetMapping
    public ResponseEntity<Boolean> trackNumber() {
        System.out.println("inside get");
        Boolean trackNo = trackService.trackNumber();
        return ResponseEntity.ok(trackNo);
    }

    @PutMapping
    public ResponseEntity<Void> updateStatus(@RequestBody boolean status) {
        System.out.println("inside put");
        trackService.updateStatus(status);
        return ResponseEntity.ok().build();
    }
}
