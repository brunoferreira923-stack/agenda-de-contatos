import { useEffect, useState, type FormEvent } from 'react';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useNavigate, useParams } from 'react-router-dom';
import { addContact, getContact, updateContact, type ContactInput } from '../data/contactStorage';

function validate({ name, phone, email }: ContactInput): string {
  if (name === '') {
    return 'Informe o nome do contato.';
  }

  if (phone.replace(/\D/g, '').length < 8) {
    return 'Informe um telefone válido, com pelo menos 8 dígitos.';
  }

  if (email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Informe um e-mail válido ou deixe o campo em branco.';
  }

  return '';
}

const ContactForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = id !== undefined;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (id === undefined) {
      return;
    }

    const contact = getContact(id);
    if (!contact) {
      navigate('/contatos');
      return;
    }

    setName(contact.name);
    setPhone(contact.phone);
    setEmail(contact.email);
  }, [id, navigate]);

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setError('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const input: ContactInput = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    };

    const message = validate(input);
    if (message !== '') {
      setError(message);
      return;
    }

    if (id !== undefined) {
      updateContact(id, input);
    } else {
      addContact(input);
    }

    // A tela fica em cache: limpa os campos para o próximo "Novo contato" abrir vazio
    resetForm();
    navigate('/contatos');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/contatos" />
          </IonButtons>
          <IonTitle>{isEditing ? 'Editar contato' : 'Novo contato'}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <form onSubmit={handleSubmit}>
          <IonItem>
            <IonInput
              type="text"
              label="Nome"
              labelPlacement="floating"
              placeholder="Nome do contato"
              value={name}
              onIonInput={(event) => setName(event.detail.value ?? '')}
            />
          </IonItem>
          <IonItem>
            <IonInput
              type="tel"
              label="Telefone"
              labelPlacement="floating"
              placeholder="(00) 00000-0000"
              value={phone}
              onIonInput={(event) => setPhone(event.detail.value ?? '')}
            />
          </IonItem>
          <IonItem>
            <IonInput
              type="email"
              label="E-mail (opcional)"
              labelPlacement="floating"
              placeholder="contato@exemplo.com"
              value={email}
              onIonInput={(event) => setEmail(event.detail.value ?? '')}
            />
          </IonItem>

          {error && (
            <IonText color="danger">
              <p>{error}</p>
            </IonText>
          )}

          <IonButton type="submit" expand="block" color="success" className="ion-margin-top">
            {isEditing ? 'Salvar alterações' : 'Salvar contato'}
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
};

export default ContactForm;
