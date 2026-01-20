from sqlalchemy.orm import Session
from models import Contact
from schemas import ContactCreate

def get_contacts(db: Session):
    return db.query(Contact).all()

def create_contact(db: Session, contact: ContactCreate):
    new_contact = Contact(**contact.dict())
    db.add(new_contact)
    db.commit()
    db.refresh(new_contact)
    return new_contact

def delete_contact(db: Session, contact_id: int):
    contact = db.query(Contact).filter(Contact.id == contact_id).first()
    if contact:
        db.delete(contact)
        db.commit()
