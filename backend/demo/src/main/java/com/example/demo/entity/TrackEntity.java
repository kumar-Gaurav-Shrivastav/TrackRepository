package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@Table(name = "track_train")
@AllArgsConstructor
@NoArgsConstructor
public class TrackEntity {
    @Id
    private Long id = 1L;
    private boolean track;
}
