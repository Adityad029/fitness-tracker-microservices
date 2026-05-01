package com.fitness.activityservice.controller;

import com.fitness.activityservice.dto.ActivityRequest;
import com.fitness.activityservice.dto.ActivityResponse;
import com.fitness.activityservice.service.ActivityService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activities")
@AllArgsConstructor
public class ActivityController {

    private ActivityService activityService;

    // POST /api/activities — log a new activity
    @PostMapping
    public ResponseEntity<ActivityResponse> trackActivity(
            @RequestBody ActivityRequest request,
            @RequestHeader("X-User-ID") String userId) {
        request.setUserId(userId);
        return ResponseEntity.ok(activityService.trackActivity(request));
    }

    // GET /api/activities — get all activities for the logged-in user
    @GetMapping
    public ResponseEntity<List<ActivityResponse>> getUserActivities(
            @RequestHeader("X-User-ID") String userId) {
        return ResponseEntity.ok(activityService.getUserActivities(userId));
    }

    // GET /api/activities/{id} — get one activity by ID
    @GetMapping("/{activityId}")
    public ResponseEntity<ActivityResponse> getActivityById(
            @PathVariable String activityId,
            @RequestHeader("X-User-ID") String userId) {
        return ResponseEntity.ok(activityService.getActivityById(activityId, userId));
    }

    // DELETE /api/activities/{id} — delete an activity
    @DeleteMapping("/{activityId}")
    public ResponseEntity<Void> deleteActivity(
            @PathVariable String activityId,
            @RequestHeader("X-User-ID") String userId) {
        activityService.deleteActivity(activityId, userId);
        return ResponseEntity.noContent().build();
    }
}

//package com.fitness.activityservice.controller;
//
//import com.fitness.activityservice.dto.ActivityRequest;
//import com.fitness.activityservice.dto.ActivityResponse;
//import com.fitness.activityservice.service.ActivityService;
//import lombok.AllArgsConstructor;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/activities")
//@AllArgsConstructor
//public class ActivityController {
//
//    private ActivityService activityService;
//
//    // ✅ POST — save a new activity
//    @PostMapping
//    public ResponseEntity<ActivityResponse> trackActivity(
//            @RequestBody ActivityRequest request,
//            @RequestHeader("X-User-ID") String userId) {
//        request.setUserId(userId);
//        return ResponseEntity.ok(activityService.trackActivity(request));
//    }
//
//    // ✅ GET ALL — fetch all activities for the logged-in user
//    //    This was completely missing — caused the 405 error
//    @GetMapping
//    public ResponseEntity<List<ActivityResponse>> getUserActivities(
//            @RequestHeader("X-User-ID") String userId) {
//        return ResponseEntity.ok(activityService.getUserActivities(userId));
//    }
//
//    // ✅ GET ONE — fetch a single activity by ID
//    @GetMapping("/{activityId}")
//    public ResponseEntity<ActivityResponse> getActivityById(
//            @PathVariable String activityId,
//            @RequestHeader("X-User-ID") String userId) {
//        return ResponseEntity.ok(activityService.getActivityById(activityId, userId));
//    }
//}


//package com.fitness.activityservice.controller;
//
//import com.fitness.activityservice.dto.ActivityRequest;
//import com.fitness.activityservice.dto.ActivityResponse;
//import com.fitness.activityservice.service.ActivityService;
//import lombok.AllArgsConstructor;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@RequestMapping("/api/activities")
//@AllArgsConstructor
//public class ActivityController {
//
//    private ActivityService activityService;
//
//    @PostMapping
//    public ResponseEntity<ActivityResponse> trackActivity(@RequestBody ActivityRequest request , @RequestHeader("X-User-ID") String userId){
//        request.setUserId(userId);
//        return ResponseEntity.ok(activityService.trackActivity(request));
//    }
//
//}
