package com.fontys.shiftpayroll.domain;

public class DuplicateAvailabilityException extends RuntimeException {

    public DuplicateAvailabilityException(String message) {
        super(message);
    }
}
