package com.fitness.activityservice.service;

import com.fitness.activityservice.ActivityRepository;
import com.fitness.activityservice.dto.ActivityRequest;
import com.fitness.activityservice.dto.ActivityResponse;
import com.fitness.activityservice.model.Activity;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ActivityService {

    private final ActivityRepository activityRepository;
    private final UserValidationService userValidationService;
    private final KafkaTemplate<String, Activity> kafkaTemplate;

    @Value("${kafka.topic.name}")
    private String topicName;

    // POST — save new activity and publish to Kafka for AI processing
    public ActivityResponse trackActivity(ActivityRequest request) {
        boolean isValidUser = userValidationService.validateUser(request.getUserId());
        if (!isValidUser) {
            throw new RuntimeException("Invalid User: " + request.getUserId());
        }

        Activity activity = Activity.builder()
                .userId(request.getUserId())
                .type(request.getType())
                .duration(request.getDuration())
                .caloriesBurned(request.getCaloriesBurned())
                .startTime(request.getStartTime())
                .additionalmetrics(request.getAdditionalmetrics())
                .build();

        Activity savedActivity = activityRepository.save(activity);

        try {
            kafkaTemplate.send(topicName, savedActivity.getUserId(), savedActivity);
        } catch (Exception e) {
            e.printStackTrace();
        }

        return mapToResponse(savedActivity);
    }

    // GET ALL — fetch all activities belonging to this user
    public List<ActivityResponse> getUserActivities(String userId) {
        return activityRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // GET ONE — fetch a single activity, scoped to the user
    public ActivityResponse getActivityById(String activityId, String userId) {
        Activity activity = activityRepository.findById(activityId)
                .orElseThrow(() -> new RuntimeException("Activity not found: " + activityId));

        if (!activity.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized: activity does not belong to user");
        }
        return mapToResponse(activity);
    }

    // DELETE — remove an activity, scoped to the user
    public void deleteActivity(String activityId, String userId) {
        Activity activity = activityRepository.findById(activityId)
                .orElseThrow(() -> new RuntimeException("Activity not found: " + activityId));

        if (!activity.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized: activity does not belong to user");
        }
        activityRepository.deleteById(activityId);
    }

    private ActivityResponse mapToResponse(Activity activity) {
        ActivityResponse response = new ActivityResponse();
        response.setId(activity.getId());
        response.setUserId(activity.getUserId());
        response.setType(activity.getType());
        response.setDuration(activity.getDuration());
        response.setCaloriesBurned(activity.getCaloriesBurned());
        response.setStartTime(activity.getStartTime());
        response.setAdditionalmetrics(activity.getAdditionalmetrics());
        response.setCreatedAt(activity.getCreatedAt());
        response.setUpdatedAt(activity.getUpdatedAt());
        return response;
    }
}



//package com.fitness.activityservice.service;
//
//import com.fitness.activityservice.ActivityRepository;
//import com.fitness.activityservice.dto.ActivityRequest;
//import com.fitness.activityservice.dto.ActivityResponse;
//import com.fitness.activityservice.model.Activity;
//import lombok.RequiredArgsConstructor;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.kafka.core.KafkaTemplate;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//import java.util.stream.Collectors;
//
//@Service
//@RequiredArgsConstructor
//public class ActivityService {
//
//    private final ActivityRepository activityRepository;
//    private final UserValidationService userValidationService;
//    private final KafkaTemplate<String, Activity> kafkaTemplate;
//
//    @Value("${kafka.topic.name}")
//    private String topicName;
//
//    // ✅ Existing method — unchanged
//    public ActivityResponse trackActivity(ActivityRequest request) {
//        boolean isValidUser = userValidationService.validateUser(request.getUserId());
//
//        if (!isValidUser) {
//            throw new RuntimeException("Invalid User: " + request.getUserId());
//        }
//
//        Activity activity = Activity.builder()
//                .userId(request.getUserId())
//                .type(request.getType())
//                .duration(request.getDuration())
//                .caloriesBurned(request.getCaloriesBurned())
//                .startTime(request.getStartTime())
//                .additionalmetrics(request.getAdditionalmetrics())
//                .build();
//
//        Activity savedActivity = activityRepository.save(activity);
//
//        try {
//            kafkaTemplate.send(topicName, savedActivity.getUserId(), savedActivity);
//        } catch (Exception e) {
//            e.printStackTrace();
//        }
//
//        return mapToResponse(savedActivity);
//    }
//
//    // ✅ NEW — get all activities for a specific user
//    public List<ActivityResponse> getUserActivities(String userId) {
//        List<Activity> activities = activityRepository.findByUserId(userId);
//        return activities.stream()
//                .map(this::mapToResponse)
//                .collect(Collectors.toList());
//    }
//
//    // ✅ NEW — get a single activity by ID, scoped to the user
//    public ActivityResponse getActivityById(String activityId, String userId) {
//        Activity activity = activityRepository.findById(activityId)
//                .orElseThrow(() -> new RuntimeException("Activity not found: " + activityId));
//
//        if (!activity.getUserId().equals(userId)) {
//            throw new RuntimeException("Unauthorized: activity does not belong to user");
//        }
//
//        return mapToResponse(activity);
//    }
//
//    private ActivityResponse mapToResponse(Activity activity) {
//        ActivityResponse response = new ActivityResponse();
//        response.setId(activity.getId());
//        response.setUserId(activity.getUserId());
//        response.setType(activity.getType());
//        response.setDuration(activity.getDuration());
//        response.setCaloriesBurned(activity.getCaloriesBurned());
//        response.setStartTime(activity.getStartTime());
//        response.setAdditionalmetrics(activity.getAdditionalmetrics());
//        response.setCreatedAt(activity.getCreatedAt());
//        response.setUpdatedAt(activity.getUpdatedAt());
//        return response;
//    }
//}

//========================================================================

//package com.fitness.activityservice.service;
//
//import com.fitness.activityservice.ActivityRepository;
//import com.fitness.activityservice.dto.ActivityRequest;
//import com.fitness.activityservice.dto.ActivityResponse;
//import com.fitness.activityservice.model.Activity;
//import lombok.RequiredArgsConstructor;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.kafka.core.KafkaTemplate;
//import org.springframework.stereotype.Service;
//
//@Service
//@RequiredArgsConstructor
//public class ActivityService {
//
//    private final ActivityRepository activityRepository;
//    private final UserValidationService userValidationService;
//    private final KafkaTemplate<String , Activity> kafkaTemplate;
//
//    @Value("${kafka.topic.name}")
//    private String topicName;
//
//    public ActivityResponse trackActivity(ActivityRequest request) {
//
//        boolean isValidUser =  userValidationService.validateUser(request.getUserId());
//
//        if(!isValidUser){
//            throw new RuntimeException("Invalid User"+ request.getUserId());
//        }
//        Activity activity = Activity.builder()
//                .userId(request.getUserId())
//                .type(request.getType())
//                .duration(request.getDuration())
//                .caloriesBurned(request.getCaloriesBurned())
//                .startTime(request.getStartTime())
//                .additionalmetrics(request.getAdditionalmetrics())
//                .build();
//
//        Activity savedActivity = activityRepository.save(activity);
//        try{
//            kafkaTemplate.send(topicName,savedActivity.getUserId(),savedActivity);
//        }catch (Exception e){
//            e.printStackTrace();
//        }
//
//        return mapToResponse(savedActivity);
//    }
//
//    private ActivityResponse mapToResponse(Activity activity) {
//        ActivityResponse response = new ActivityResponse();
//        response.setId(activity.getId());
//        response.setUserId(activity.getUserId());
//        response.setType(activity.getType());
//        response.setDuration(activity.getDuration());
//        response.setCaloriesBurned(activity.getCaloriesBurned());
//        response.setStartTime(activity.getStartTime());
//        response.setAdditionalmetrics(activity.getAdditionalmetrics());
//        response.setCreatedAt(activity.getCreatedAt());
//        response.setUpdatedAt(activity.getUpdatedAt());
//
//        return response;
//    }
//}
