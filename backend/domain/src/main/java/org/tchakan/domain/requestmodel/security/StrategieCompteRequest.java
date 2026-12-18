package org.tchakan.domain.requestmodel.security;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

public record StrategieCompteRequest(
        @Min(8) @Max(128) int longueurMinimale,
        @Min(0) @Max(20) int nbMajuscules,
        @Min(0) @Max(20) int nbChiffres,
        @Min(0) @Max(20) int nbCaracteresSpeciaux,
        @Min(0) @Max(100) int nbTentativesMax,
        @Min(0) @Max(10080) int dureeVerrouillageMinutes,
        @Min(0) @Max(3650) int dureeValiditeJours,
        @Min(0) @Max(365) int dureeAlerteJours) {
}
