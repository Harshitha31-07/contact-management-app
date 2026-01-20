from pydantic import BaseModel

class ContactCreate(BaseModel):
    name: str
    email: str
    phone: str

class Contact(ContactCreate):
    id: int

    class Config:
        orm_mode = True
