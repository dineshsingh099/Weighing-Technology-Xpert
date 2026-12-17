from pydantic import BaseModel, ConfigDict


class UserSchema(BaseModel):
    name: str
    company_name: str
    email: str
    phone: str
    password: str


class UserResponseSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    company_name: str
    email: str
    phone: str

class LoginSchema(BaseModel):
    email: str
    password: str
