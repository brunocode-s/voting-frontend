import React, { useState } from 'react';
import styled from 'styled-components';
import { X, Plus, Trash2, Calendar, AlertCircle } from 'lucide-react';

const Modal = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
  overflow-y: auto;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 1rem;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
`;

const ModalHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  padding: 0.5rem;
  border-radius: 0.375rem;
  transition: all 0.2s;

  &:hover {
    background: #f3f4f6;
    color: #1f2937;
  }
`;

const ModalBody = styled.div`
  padding: 1.5rem;
`;

const Section = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  min-height: 100px;
  resize: vertical;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const Checkbox = styled.input`
  width: 1rem;
  height: 1rem;
  margin-right: 0.5rem;
  cursor: pointer;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  color: #374151;
  cursor: pointer;
`;

const Card = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
  background: #f9fafb;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const CardTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  background: ${props => props.variant === 'danger' ? '#ef4444' : props.variant === 'secondary' ? '#6b7280' : '#2563eb'};
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background 0.2s;

  &:hover {
    background: ${props => props.variant === 'danger' ? '#dc2626' : props.variant === 'secondary' ? '#4b5563' : '#1d4ed8'};
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
  position: sticky;
  bottom: 0;
  background: white;
  padding: 1.5rem;
  margin: 0 -1.5rem -1.5rem -1.5rem;
`;

const Alert = styled.div`
  padding: 0.75rem;
  background: ${props => props.type === 'error' ? '#fef2f2' : '#f0fdf4'};
  border: 1px solid ${props => props.type === 'error' ? '#fecaca' : '#bbf7d0'};
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.type === 'error' ? '#b91c1c' : '#166534'};
  margin-bottom: 1rem;
`;

const ElectionCreator = ({ isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [electionData, setElectionData] = useState({
    title: '',
    description: '',
    start_date: '',
    end_date: '',
    is_active: false,
    allow_multiple_positions: true,
    require_voter_verification: true,
  });

  const [positions, setPositions] = useState([
    {
      title: '',
      description: '',
      display_order: 0,
      max_candidates_to_select: 1,
      candidates: [
        {
          name: '',
          party: '',
          biography: '',
          manifesto: '',
          image_url: '',
          display_order: 0,
        }
      ]
    }
  ]);

  const handleElectionChange = (field, value) => {
    setElectionData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const addPosition = () => {
    setPositions([...positions, {
      title: '',
      description: '',
      display_order: positions.length,
      max_candidates_to_select: 1,
      candidates: [
        {
          name: '',
          party: '',
          biography: '',
          manifesto: '',
          image_url: '',
          display_order: 0,
        }
      ]
    }]);
  };

  const removePosition = (index) => {
    setPositions(positions.filter((_, i) => i !== index));
  };

  const updatePosition = (index, field, value) => {
    const updated = [...positions];
    updated[index][field] = value;
    setPositions(updated);
  };

  const addCandidate = (positionIndex) => {
    const updated = [...positions];
    updated[positionIndex].candidates.push({
      name: '',
      party: '',
      biography: '',
      manifesto: '',
      image_url: '',
      display_order: updated[positionIndex].candidates.length,
    });
    setPositions(updated);
  };

  const removeCandidate = (positionIndex, candidateIndex) => {
    const updated = [...positions];
    updated[positionIndex].candidates = updated[positionIndex].candidates.filter((_, i) => i !== candidateIndex);
    setPositions(updated);
  };

  const updateCandidate = (positionIndex, candidateIndex, field, value) => {
    const updated = [...positions];
    updated[positionIndex].candidates[candidateIndex][field] = value;
    setPositions(updated);
  };

  const validateForm = () => {
    if (!electionData.title.trim()) return 'Election title is required';
    if (!electionData.start_date) return 'Start date is required';
    if (!electionData.end_date) return 'End date is required';
    if (new Date(electionData.start_date) >= new Date(electionData.end_date)) {
      return 'End date must be after start date';
    }
    if (positions.length === 0) return 'At least one position is required';
    
    for (let i = 0; i < positions.length; i++) {
      const pos = positions[i];
      if (!pos.title.trim()) return `Position ${i + 1} title is required`;
      if (pos.candidates.length === 0) return `Position "${pos.title}" must have at least one candidate`;
      
      for (let j = 0; j < pos.candidates.length; j++) {
        const cand = pos.candidates[j];
        if (!cand.name.trim()) return `Candidate ${j + 1} in "${pos.title}" must have a name`;
      }
    }
    
    return null;
  };

  const handleSubmit = async () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Create election
      const electionRes = await fetch('http://localhost:5001/api/elections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(electionData),
      });

      if (!electionRes.ok) {
        const data = await electionRes.json();
        throw new Error(data.error || 'Failed to create election');
      }

      const { election_id } = await electionRes.json();

      // Create positions and candidates
      for (const position of positions) {
        const posRes = await fetch('http://localhost:5001/api/positions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            election_id,
            title: position.title,
            description: position.description,
            display_order: position.display_order,
            max_candidates_to_select: position.max_candidates_to_select,
          }),
        });

        if (!posRes.ok) throw new Error('Failed to create position');

        const { position_id } = await posRes.json();

        // Create candidates for this position
        for (const candidate of position.candidates) {
          const candRes = await fetch('http://localhost:5001/api/candidates', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
              position_id,
              name: candidate.name,
              party: candidate.party,
              biography: candidate.biography,
              manifesto: candidate.manifesto,
              image_url: candidate.image_url,
              display_order: candidate.display_order,
            }),
          });

          if (!candRes.ok) throw new Error('Failed to create candidate');
        }
      }

      setSuccess('Election created successfully!');
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 1500);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Modal onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Create New Election</ModalTitle>
          <CloseButton onClick={onClose}>
            <X size={24} />
          </CloseButton>
        </ModalHeader>

        <ModalBody>
          {error && (
            <Alert type="error">
              <AlertCircle size={20} />
              {error}
            </Alert>
          )}

          {success && (
            <Alert type="success">
              <AlertCircle size={20} />
              {success}
            </Alert>
          )}

          <Section>
            <SectionTitle>
              <Calendar size={20} />
              Election Details
            </SectionTitle>
            
            <FormGroup>
              <Label>Election Title *</Label>
              <Input
                type="text"
                value={electionData.title}
                onChange={(e) => handleElectionChange('title', e.target.value)}
                placeholder="e.g., 2024 Student Council Election"
              />
            </FormGroup>

            <FormGroup>
              <Label>Description</Label>
              <TextArea
                value={electionData.description}
                onChange={(e) => handleElectionChange('description', e.target.value)}
                placeholder="Describe the purpose and scope of this election..."
              />
            </FormGroup>

            <FormGrid>
              <FormGroup>
                <Label>Start Date *</Label>
                <Input
                  type="datetime-local"
                  value={electionData.start_date}
                  onChange={(e) => handleElectionChange('start_date', e.target.value)}
                />
              </FormGroup>

              <FormGroup>
                <Label>End Date *</Label>
                <Input
                  type="datetime-local"
                  value={electionData.end_date}
                  onChange={(e) => handleElectionChange('end_date', e.target.value)}
                />
              </FormGroup>
            </FormGrid>

            <FormGroup>
              <CheckboxLabel>
                <Checkbox
                  type="checkbox"
                  checked={electionData.is_active}
                  onChange={(e) => handleElectionChange('is_active', e.target.checked)}
                />
                Set as active immediately
              </CheckboxLabel>
            </FormGroup>

            <FormGroup>
              <CheckboxLabel>
                <Checkbox
                  type="checkbox"
                  checked={electionData.allow_multiple_positions}
                  onChange={(e) => handleElectionChange('allow_multiple_positions', e.target.checked)}
                />
                Allow voters to vote for multiple positions
              </CheckboxLabel>
            </FormGroup>

            <FormGroup>
              <CheckboxLabel>
                <Checkbox
                  type="checkbox"
                  checked={electionData.require_voter_verification}
                  onChange={(e) => handleElectionChange('require_voter_verification', e.target.checked)}
                />
                Require voter verification
              </CheckboxLabel>
            </FormGroup>
          </Section>

          <Section>
            <SectionTitle>
              Positions & Candidates
              <Button onClick={addPosition} style={{ marginLeft: 'auto' }}>
                <Plus size={16} />
                Add Position
              </Button>
            </SectionTitle>

            {positions.map((position, posIndex) => (
              <Card key={posIndex}>
                <CardHeader>
                  <CardTitle>Position {posIndex + 1}</CardTitle>
                  {positions.length > 1 && (
                    <Button
                      variant="danger"
                      onClick={() => removePosition(posIndex)}
                    >
                      <Trash2 size={16} />
                      Remove
                    </Button>
                  )}
                </CardHeader>

                <FormGroup>
                  <Label>Position Title *</Label>
                  <Input
                    type="text"
                    value={position.title}
                    onChange={(e) => updatePosition(posIndex, 'title', e.target.value)}
                    placeholder="e.g., President, Vice President"
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Description</Label>
                  <TextArea
                    value={position.description}
                    onChange={(e) => updatePosition(posIndex, 'description', e.target.value)}
                    placeholder="Describe the role and responsibilities..."
                    style={{ minHeight: '80px' }}
                  />
                </FormGroup>

                <FormGrid>
                  <FormGroup>
                    <Label>Display Order</Label>
                    <Input
                      type="number"
                      value={position.display_order}
                      onChange={(e) => updatePosition(posIndex, 'display_order', parseInt(e.target.value))}
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Max Selections</Label>
                    <Input
                      type="number"
                      min="1"
                      value={position.max_candidates_to_select}
                      onChange={(e) => updatePosition(posIndex, 'max_candidates_to_select', parseInt(e.target.value))}
                    />
                  </FormGroup>
                </FormGrid>

                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <Label style={{ marginBottom: 0 }}>Candidates</Label>
                    <Button onClick={() => addCandidate(posIndex)}>
                      <Plus size={14} />
                      Add Candidate
                    </Button>
                  </div>

                  {position.candidates.map((candidate, candIndex) => (
                    <div key={candIndex} style={{ background: 'white', padding: '1rem', borderRadius: '0.375rem', marginBottom: '0.75rem', border: '1px solid #e5e7eb' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>Candidate {candIndex + 1}</span>
                        {position.candidates.length > 1 && (
                          <Button
                            variant="danger"
                            onClick={() => removeCandidate(posIndex, candIndex)}
                            style={{ padding: '0.25rem 0.5rem' }}
                          >
                            <Trash2 size={14} />
                          </Button>
                        )}
                      </div>

                      <FormGrid>
                        <FormGroup>
                          <Label>Name *</Label>
                          <Input
                            type="text"
                            value={candidate.name}
                            onChange={(e) => updateCandidate(posIndex, candIndex, 'name', e.target.value)}
                            placeholder="Candidate name"
                          />
                        </FormGroup>

                        <FormGroup>
                          <Label>Party</Label>
                          <Input
                            type="text"
                            value={candidate.party}
                            onChange={(e) => updateCandidate(posIndex, candIndex, 'party', e.target.value)}
                            placeholder="Political party (optional)"
                          />
                        </FormGroup>
                      </FormGrid>

                      <FormGroup>
                        <Label>Biography</Label>
                        <TextArea
                          value={candidate.biography}
                          onChange={(e) => updateCandidate(posIndex, candIndex, 'biography', e.target.value)}
                          placeholder="Candidate background..."
                          style={{ minHeight: '60px' }}
                        />
                      </FormGroup>

                      <FormGroup>
                        <Label>Manifesto</Label>
                        <TextArea
                          value={candidate.manifesto}
                          onChange={(e) => updateCandidate(posIndex, candIndex, 'manifesto', e.target.value)}
                          placeholder="Campaign promises and goals..."
                          style={{ minHeight: '60px' }}
                        />
                      </FormGroup>

                      <FormGroup>
                        <Label>Image URL</Label>
                        <Input
                          type="url"
                          value={candidate.image_url}
                          onChange={(e) => updateCandidate(posIndex, candIndex, 'image_url', e.target.value)}
                          placeholder="https://example.com/image.jpg"
                        />
                      </FormGroup>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </Section>
        </ModalBody>

        <ButtonGroup>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating...' : 'Create Election'}
          </Button>
        </ButtonGroup>
      </ModalContent>
    </Modal>
  );
};

export default ElectionCreator;