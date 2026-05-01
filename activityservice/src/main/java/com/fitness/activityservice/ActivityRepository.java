package com.fitness.activityservice;

import com.fitness.activityservice.model.Activity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityRepository extends MongoRepository<Activity, String> {

    // ✅ Spring Data MongoDB auto-implements this from the method name
    //    Returns all activities belonging to a specific user
    List<Activity> findByUserId(String userId);
}

//package com.fitness.activityservice;
//
//import com.fitness.activityservice.model.Activity;
//import org.springframework.data.mongodb.repository.MongoRepository;
//import org.springframework.stereotype.Repository;
//
//@Repository
//public interface ActivityRepository extends MongoRepository<Activity,String> {
//}
