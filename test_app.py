import pytest
from app import multiply

def test_multiply_positive():
    assert multiply(3, 4) == 12
    assert multiply(5, 5) == 25

def test_multiply_negative():
    assert multiply(-3, 4) == -12
    assert multiply(-3, -4) == 12

def test_multiply_zero():
    assert multiply(5, 0) == 0
    assert multiply(0, 5) == 0
    assert multiply(0, 0) == 0
