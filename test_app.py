import pytest
from app import multiply, register_user, users_db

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

def test_register_user():
    users_db.clear()
    success, msg = register_user("alice", "secret123")
    assert success is True
    assert "successfully" in msg
    assert "alice" in users_db

    # Test duplicate registration
    success, msg = register_user("alice", "different")
    assert success is False

    # Test missing fields
    success, msg = register_user("", "password")
    assert success is False
    success, msg = register_user("bob", "")
    assert success is False
