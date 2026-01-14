package com.example.demo.service;

import com.example.demo.dto.TrackRepository;
import com.example.demo.entity.TrackEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TrackService {

    private final TrackRepository trackRepository;

    public Boolean trackNumber() {
        return trackRepository.findById(1L)
                .map(TrackEntity::isTrack).orElse(false);
    }

    public void updateStatus(boolean status) {
        TrackEntity entity = trackRepository.findById(1L).orElse(new TrackEntity());
        entity.setTrack(status);
        trackRepository.save(entity);
    }
}
